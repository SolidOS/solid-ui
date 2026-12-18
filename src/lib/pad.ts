/** **************
 *   Notepad Widget
 */

/** @module pad
 */
import ns from './ns'
import { Namespace, NamedNode, literal, st, IndexedFormula, type FetchError } from 'rdflib'
import { newThing, errorMessageBlock } from '../widgets'
import { beep } from '../utils'
import { log } from './debug'
import { solidLogicSingleton } from 'solid-logic'
import { style } from './style'
import '../components/error-state'
export {
  renderParticipants,
  participationObject,
  manageParticipation,
  recordParticipation
} from './participation'

const store = solidLogicSingleton.store

const PAD = Namespace('http://www.w3.org/ns/pim/pad#')

type notepadOptions = {
  statusArea?: HTMLDivElement
  exists?: boolean
}
/**
 * @ignore
 */
class NotepadElement extends HTMLElement {
  subject?: NamedNode
}
/**
 * @ignore
 */
class NotepadPart extends HTMLElement {
  subject?: NamedNode
  value?: string
  state?: Number
  lastSent?: String
  pendingInput?: boolean
  conflictBase?: string
}

// A line with typing not yet saved must not be overwritten by a remote refresh.
const hasUnsavedLocalEdit = (part: NotepadPart): boolean =>
  Boolean(part.pendingInput) || (part.state !== undefined && part.state !== 0)
/** Figure out a random color from my webid
 *
 * @param {NamedNode} author - The author of text being displayed
 * @returns {String} The CSS color generated, constrained to be light for a background color
 */
export function lightColorHash (author?: NamedNode): string {
  const hash = function (x) {
    return x.split('').reduce(function (a, b) {
      a = (a << 5) - a + b.charCodeAt(0)
      return a & a
    }, 0)
  }
  return author && author.uri
    ? '#' + ((hash(author.uri) & 0xffffff) | 0xc0c0c0).toString(16)
    : '#ffffff' // c0c0c0  forces pale
} // no id -> white

/**  notepad
 *
 * @param {HTMLDocument} dom - the web page of the browser
 * @param {NamedNode} padDoc - the document in which the participation should be shown
 * @param {NamedNode} subject - the thing in which participation is happening
 * @param {NamedNode} me - person who is logged into the pod
 * @param {notepadOptions} options - the options that can be passed in consist of statusArea, exists
 */
export function notepad (
  dom: HTMLDocument,
  padDoc: NamedNode,
  subject: NamedNode,
  me: NamedNode,
  options?: notepadOptions
) {
  options = options || {}
  const exists = options.exists
  const table: any = dom.createElement('table')
  const kb = store

  if (me && !me.uri) throw new Error('UI.pad.notepad:  Invalid userid')

  const updater = store.updater

  const PAD = Namespace('http://www.w3.org/ns/pim/pad#')

  table.setAttribute('style', style.notepadStyle)

  let upstreamStatus: HTMLElement | null = null
  let downstreamStatus: HTMLElement | null = null

  if (options.statusArea) {
    const t = options.statusArea.appendChild(dom.createElement('table'))
    const tr = t.appendChild(dom.createElement('tr'))
    upstreamStatus = tr.appendChild(dom.createElement('td'))
    downstreamStatus = tr.appendChild(dom.createElement('td'))

    if (upstreamStatus) {
      upstreamStatus.setAttribute('style', style.upstreamStatus)
    }
    if (downstreamStatus) {
      downstreamStatus.setAttribute('style', style.downstreamStatus)
    }
  }
  /* @@ TODO want to look into this, it seems upstream should be a boolean and default to false ?
   *
   */
  const complain = function (message: string, upstream: boolean = false) {
    log(message)
    if ((options as notepadOptions).statusArea) {
      ;(upstream
        ? (upstreamStatus as HTMLElement)
        : (downstreamStatus as HTMLElement)
      ).appendChild(errorMessageBlock(dom, message, 'pink'))
    }
  }
  // @@ TODO need to refactor so that we don't have to type cast
  const clearStatus = function (_upsteam?: any) {
    if ((options as notepadOptions).statusArea) {
      ;((options as notepadOptions).statusArea as HTMLElement).innerHTML = ''
    }
  }

  const setPartStyle = function (
    part: NotepadPart,
    colors?: string,
    pending?: any
  ) {
    const chunk = part.subject
    colors = colors || ''
    const baseStyle = style.baseStyle
    const headingCore = style.headingCore
    const headingStyle = style.headingStyle

    const author = kb.any(chunk as any, ns.dc('author'))
    if (!colors && author) {
      // Hash the user webid for now -- later allow user selection!
      const bgcolor = lightColorHash(author as any)
      colors =
        'color: ' +
        (pending ? '#888' : 'black') +
        '; background-color: ' +
        bgcolor +
        ';'
    }

    // @@ TODO Need to research when this can be an object with the indent stored in value
    // and when the indent is stored as a Number itself, not in an object.
    let indent: any = kb.any(chunk as any, PAD('indent'))

    indent = indent ? indent.value : 0
    const localStyle =
      indent >= 0
        ? baseStyle + 'text-indent: ' + indent * 3 + 'em;'
        : headingCore + headingStyle[-1 - indent]
    // ? baseStyle + 'padding-left: ' + (indent * 3) + 'em;'
    part.setAttribute('style', localStyle + colors)
  }

  const removePart = function (part: NotepadPart) {
    const chunk = part.subject
    if (!chunk) throw new Error('No chunk for line to be deleted!') // just in case
    const prev: any = kb.any(undefined, PAD('next'), chunk as any)
    const next: any = kb.any(chunk as any, PAD('next'))
    if (prev.sameTerm(subject) && next.sameTerm(subject)) {
      // Last one
      log('You can\'t delete the only line.')
      return
    }

    const del = kb
      .statementsMatching(chunk as any, undefined, undefined, padDoc)
      .concat(kb.statementsMatching(undefined, undefined, chunk as any, padDoc))
    const ins = [st(prev, PAD('next'), next, padDoc)]

    // @@ TODO what should we do if chunk is not a NamedNode should we
    // assume then it is a string?
    if (chunk instanceof NamedNode) {
      const label = chunk.uri.slice(-4)

      log('Deleting line ' + label)
    }
    if (!updater) {
      throw new Error('have no updater')
    }
    // @@ TODO below you can see that before is redefined and not a boolean
    updater.update(del, ins, function (uri, ok, errorMessage, response) {
      if (ok) {
        const row = part.parentNode
        if (row) {
          const before: any = row.previousSibling
          if (row.parentNode) {
            row.parentNode.removeChild(row)
          }
          // console.log('    deleted line ' + label + ' ok ' + part.value)
          if (before && before.firstChild) {
            // @@ TODO IMPORTANT FOCUS ISN'T A PROPERTY ON A CHILDNODE
            before.firstChild.focus()
          }
          flushQueuedReload()
        }
      } else if (response && (response as any).status === 409) {
        // Conflict
        setPartStyle(part, 'color: black;  background-color: #ffd;') // yellow
        part.state = 0 // Needs downstream refresh
        beep(0.5, 512) // Ooops clash with other person
        setTimeout(function () {
          // Ideally, beep! @@
          reloadAndSync() // Throw away our changes and
          // updater.requestDownstreamAction(padDoc, reloadAndSync)
        }, 1000)
      } else {
        log('    removePart FAILED ' + chunk + ': ' + errorMessage)
        log('    removePart was deleting :\'' + del)
        setPartStyle(part, 'color: black;  background-color: #fdd;') // failed
        const res = response
          ? (response as any).status
          : ' [no response field] '
        complain(
          'Error ' + res + ' saving changes: ' + String(errorMessage)
        ) // upstream,
        part.state = 0
        part.pendingInput = false
        flushQueuedReload()
        // updater.requestDownstreamAction(padDoc, reloadAndSync);
      }
    })
  } // removePart

  const changeIndent = function (part: NotepadPart, chunk: string, delta) {
    const del = kb.statementsMatching(chunk as any, PAD('indent'))
    const current = del.length ? Number(del[0].object.value) : 0
    if (current + delta < -3) return //  limit negative indent
    const newIndent = current + delta
    const ins = st(chunk as any, PAD('indent'), newIndent, padDoc)
    if (!updater) {
      throw new Error('no updater')
    }
    updater.update(del, ins as any, function (uri, ok, errorBody) {
      if (!ok) {
        log(
          'Indent change FAILED \'' +
            newIndent +
            '\' for ' +
            padDoc +
            ': ' +
            errorBody
        )
        setPartStyle(part, 'color: black;  background-color: #fdd;') // failed
        updater.requestDownstreamAction(padDoc, reloadAndSync)
      } else {
        setPartStyle(part) // Implement the indent
      }
    })
  }

  const addListeners = function (part: any, chunk: any) {
    let inputDebounceTimer: ReturnType<typeof setTimeout> | null = null
    part.addEventListener('keydown', function (event) {
      if (!updater) {
        throw new Error('no updater')
      }

      let queueProperty, queue
      //  up 38; down 40; left 37; right 39     tab 9; shift 16; escape 27
      switch (event.keyCode) {
        case 13: { // Return
          const before: NotepadElement = event.shiftKey
          log('enter') // Shift-return inserts before -- only way to add to top of pad.
          if (before) {
            queue = kb.any(undefined, PAD('next'), chunk)
            queueProperty = 'newlinesAfter'
          } else {
            queue = kb.any(chunk, PAD('next'))
            queueProperty = 'newlinesBefore'
          }
          queue[queueProperty] = queue[queueProperty] || 0
          queue[queueProperty] += 1
          if (queue[queueProperty] > 1) {
            log('    queueing newline queue = ' + queue[queueProperty])
            return
          }
          log('    go ahead line before ' + queue[queueProperty])
          newChunk(part, before) // was document.activeElement
          break
        }
        case 8: // Delete
          if (part.value.length === 0) {
            log(
              'Delete key line ' + chunk.uri.slice(-4) + ' state ' + part.state
            )

            switch (part.state) {
              case 1: // contents being sent
              case 2: // contents need to be sent again
                part.state = 4 // delete me
                return
              case 3: // already being deleted
              case 4: // already deleted state
                return
              case undefined:
              case 0:
                part.state = 3 // being deleted
                removePart(part)
                event.preventDefault()
                break // continue
              default:
                throw new Error('pad: Unexpected state ' + part)
            }
          }
          break
        case 9: { // Tab
          const delta = event.shiftKey ? -1 : 1
          changeIndent(part, chunk, delta)
          event.preventDefault() // default is to highlight next field
          break
        }
        case 27: // ESC
          log('escape')
          updater.requestDownstreamAction(padDoc, reloadAndSync)
          event.preventDefault()
          break

        case 38: // Up
          if (part.parentNode.previousSibling) {
            part.parentNode.previousSibling.firstChild.focus()
            event.preventDefault()
          }
          break

        case 40: // Down
          if (part.parentNode.nextSibling) {
            part.parentNode.nextSibling.firstChild.focus()
            event.preventDefault()
          }
          break

        default:
      }
    })

    const updateStore = function (part: NotepadPart) {
      const chunk = part.subject
      const newOne = part.value
      if (!chunk || newOne === undefined || !updater || !kb.fetcher) {
        throw new Error('Cannot save pad line without its subject, text and store')
      }
      const fetcher = kb.fetcher
      const content = ns.sioc('content')
      setPartStyle(part, undefined, true)
      const currentContent = kb.statementsMatching(chunk, content, undefined, padDoc)
      const old = currentContent[0]?.object.value
      const replacement = st(chunk, content, literal(newOne), padDoc)
      if (part.lastSent && old !== part.lastSent) {
        log(`Pad line changed since the last save: ${chunk.uri}`)
      }
      part.lastSent = newOne

      const completeUpdate = function (ok: boolean, errorBody?: string, status?: number) {
        if (!ok) {
          log(`Pad line save failed (${status ?? 'network error'}): ${errorBody}`)
          part.lastSent = undefined
          if (status === 409 || status === 412) {
            part.conflictBase = old
            setPartStyle(part, 'color: black;  background-color: #fdd;')
            part.state = 0
            beep(0.5, 512)
            reloadQueued = true
            flushQueuedReload()
          } else {
            setPartStyle(part, 'color: black;  background-color: #fdd;') // failed pink
            if (!status || status === 502 || status === 503) {
              // Transient server error – retry after a short delay
              part.state = 0
              part.pendingInput = true
              setTimeout(() => {
                part.pendingInput = false
                if (part.state === 0 || part.state === undefined) {
                  part.state = 1
                  updateStore(part)
                }
              }, 2000)
            } else {
              part.state = 0
              complain(
                '    Error ' + status + ' sending data: ' + errorBody,
                true
              )
              beep(1.0, 128) // Other
              flushQueuedReload()
            }
          }
        } else {
          delete part.conflictBase
          clearStatus(true) // upstream
          setPartStyle(part) // synced
          log('    Patch ok \'' + old + '\' -> \'' + newOne + '\' ')

          if (part.state === 4) {
            //  delete me
            part.state = 3
            removePart(part)
          } else if (part.state === 3) {
            // being deleted
            // pass
          } else if (part.state === 2) {
            part.state = 1 // pending: lock
            updateStore(part)
          } else {
            part.state = 0 // clear lock
            flushQueuedReload()
          }
        }
      }

      const save = async () => {
        let protocol = updater.editable(padDoc)
        if (protocol === undefined) {
          await fetcher.load(padDoc)
          protocol = updater.editable(padDoc)
        }
        if (protocol === 'DAV' || protocol === 'LOCALFILE') {
          updater.update(currentContent, [replacement], (_uri, ok, message, response) => {
            const status = response && ('status' in response ? response.status : (response as FetchError).response?.status)
            completeUpdate(ok, message, status)
          })
          return
        }
        if (protocol !== 'N3PATCH' && protocol !== 'SPARQL') {
          completeUpdate(false, 'The Pad server does not support editing this document.', 405)
          return
        }

        // Match the stored value on the server, not the value this tab last saw.
        const current = `${chunk.toNT()} ${content.toNT()} ?previous .`
        const next = replacement.toNT()
        const acceptsN3 = fetcher.getHeader(padDoc, 'accept-patch')?.some(
          value => value.split(',').some(type => type.trim() === 'text/n3')
        )
        const useN3 = protocol === 'N3PATCH' || acceptsN3 === true
        const data = useN3
          ? `@prefix solid: <http://www.w3.org/ns/solid/terms#>.
_:patch a solid:InsertDeletePatch;
  solid:where { ${current} };
  solid:deletes { ${current} };
  solid:inserts { ${next} }.`
          : `DELETE { ${current} } INSERT { ${next} } WHERE { ${current} }`
        await fetcher.webOperation('PATCH', padDoc, {
          contentType: useN3 ? 'text/n3' : 'application/sparql-update',
          data
        })
        return useN3
      }

      save().then(useN3 => {
        if (useN3 === undefined) return
        kb.removeMatches(chunk, content, undefined, padDoc)
        kb.add(replacement.subject, replacement.predicate, replacement.object, padDoc)
        // SPARQL can report success even if the row was deleted and WHERE matched nothing.
        if (!useN3) reloadQueued = true
        completeUpdate(true)
      }, (error: FetchError) => {
        const status = error.response?.status ?? error.status
        completeUpdate(false, error.message, typeof status === 'number' ? status : undefined)
      })
    }

    part.addEventListener('input', function inputChangeListener (_event) {
      // debug.log("input changed "+part.value);
      setPartStyle(part, undefined, true) // grey out - not synced
      log('Input event state ' + part.state + ' value \'' + part.value + '\'')
      switch (part.state) {
        case 3: // being deleted
          return
        case 4: // needs to be deleted
          return
        case 2: // needs content updating, we know
          return
        case 1:
          part.state = 2 // lag we need another patch
          return
        case 0:
        case undefined:
          // Debounce: wait for a pause in typing before sending PATCH
          if (inputDebounceTimer !== null) clearTimeout(inputDebounceTimer)
          part.pendingInput = true
          inputDebounceTimer = setTimeout(() => {
            inputDebounceTimer = null
            part.pendingInput = false
            if (part.state === 0 || part.state === undefined) {
              part.state = 1 // being updated
              updateStore(part)
            }
          }, 400)
      }
    }) // listener
  } // addlisteners

  // @@ TODO Need to research before as it appears to be used as an Element and a boolean
  const newPartAfter = function (
    tr1: HTMLTableElement,
    chunk: String,
    before?: NotepadElement | boolean
  ) {
    // @@ take chunk and add listeners
    let text: any = kb.any(chunk as any, ns.sioc('content'))
    text = text ? text.value : ''
    const tr = dom.createElement('tr')
    if (before) {
      table.insertBefore(tr, tr1)
    } else {
      // after
      if (tr1 && tr1.nextSibling) {
        table.insertBefore(tr, tr1.nextSibling)
      } else {
        table.appendChild(tr)
      }
    }
    const part: any = tr.appendChild(dom.createElement('input'))
    part.subject = chunk
    part.setAttribute('type', 'text')
    part.value = text
    if (me) {
      setPartStyle(part, '')
      addListeners(part, chunk)
    } else {
      setPartStyle(part, 'color: #222; background-color: #fff')
      log('Note can\'t add listeners - not logged in')
    }
    return part
  }

  /* @@ TODO we need to look at indent, it can be a Number or an Object this doesn't seem correct.
   */
  const newChunk = function (ele?: NotepadElement, before?: NotepadElement) {
    // element of chunk being split
    const kb = store
    let indent: any = 0
    let queueProperty: string | null = null
    let here, prev, next, queue, tr1: any

    if (ele) {
      if (ele.tagName.toLowerCase() !== 'input') {
        log('return pressed when current document is: ' + ele.tagName)
      }
      here = ele.subject
      indent = kb.any(here, PAD('indent'))
      indent = indent ? Number(indent.value) : 0
      if (before) {
        prev = kb.any(undefined, PAD('next'), here)
        next = here
        queue = prev
        queueProperty = 'newlinesAfter'
      } else {
        prev = here
        next = kb.any(here, PAD('next'))
        queue = next
        queueProperty = 'newlinesBefore'
      }
      tr1 = ele.parentNode
    } else {
      prev = subject
      next = subject
      tr1 = undefined
    }

    const chunk = newThing(padDoc)
    const label = chunk.uri.slice(-4)

    const del = [st(prev, PAD('next'), next, padDoc)]
    const ins = [
      st(prev, PAD('next'), chunk, padDoc),
      st(chunk, PAD('next'), next, padDoc),
      st(chunk, ns.dc('author'), me, padDoc),
      st(chunk, ns.sioc('content'), '' as any, padDoc)
    ]
    if (indent > 0) {
      // Do not inherit
      ins.push(st(chunk, PAD('indent'), indent, padDoc))
    }

    log('    Fresh chunk ' + label + ' proposed')
    if (!updater) {
      throw new Error('no updater')
    }
    updater.update(del, ins, function (uri, ok, errorBody, _xhr) {
      if (!ok) {
        // alert("Error writing new line " + label + ": " + errorBody);
        log('    ERROR writing new line ' + label + ': ' + errorBody)
      } else {
        const newPart = newPartAfter(tr1, chunk, before)
        setPartStyle(newPart)
        newPart.focus() // Note this is delayed
        if (queueProperty) {
          log(
            '    Fresh chunk ' +
              label +
              ' updated, queue = ' +
              queue[queueProperty]
          )
          queue[queueProperty] -= 1
          if (queue[queueProperty] > 0) {
            log('    Implementing queued newlines = ' + next.newLinesBefore)
            newChunk(newPart, before)
          }
        }
      }
    })
  }

  const consistencyIssues = function (): string[] {
    const found: { [uri: string]: boolean } = {}
    const issues: string[] = []

    if (!kb.the(subject, PAD('next'))) {
      return ['No initial next pointer']
    }
    let prev = subject
    let chunk
    for (;;) {
      chunk = kb.the(prev, PAD('next'))
      if (!chunk) {
        issues.push('No next pointer from ' + prev)
        break
      }
      if (chunk.sameTerm(subject)) {
        break
      }
      prev = chunk
      const label = chunk.uri.split('#')[1]
      if (found[chunk.uri]) {
        issues.push('Loop through ' + label)
        break
      }

      found[chunk.uri] = true
      let k = kb.each(chunk, PAD('next')).length
      if (k !== 1) {
        issues.push('Should be 1 not ' + k + ' next pointer for ' + label)
      }

      k = kb.each(chunk, PAD('indent')).length
      if (k > 1) {
        issues.push('Should be 0 or 1 not ' + k + ' indent for ' + label)
      }

      k = kb.each(chunk, ns.sioc('content')).length
      if (k !== 1) {
        issues.push('Should be 1 not ' + k + ' contents for ' + label)
      }

      k = kb.each(chunk, ns.dc('author')).length
      if (k !== 1) {
        issues.push('Should be 1 not ' + k + ' author for ' + label)
      }
    }
    kb.statementsMatching(undefined, ns.sioc('content'), undefined, padDoc)
      .forEach(statement => {
        if (!found[statement.subject.value] && !statement.subject.sameTerm(subject)) {
          issues.push('Loose chunk! ' + statement.subject.value)
        }
      })
    return issues
  }

  const consistencyCheck = function () {
    const issues = consistencyIssues()
    issues.forEach(issue => complain(issue))
    return issues.length === 0
  }

  const showConsistencyError = function (issues: string[]) {
    const errorState = dom.createElement('solid-ui-error-state') as HTMLElement & {
      title: string
      message: string
    }
    errorState.title = 'Pad data needs attention'
    errorState.message = [
      ...issues,
      '',
      `Source document: ${padDoc.uri}`,
      'You can open this resource in the Source pane to inspect or edit the RDF directly.'
    ].join('\n')
    const repairButton = dom.createElement('button')
    repairButton.type = 'button'
    repairButton.textContent = 'Repair Pad'
    repairButton.addEventListener('click', () => {
      repairButton.disabled = true
      repairPad(errorState, repairButton)
    })
    errorState.appendChild(repairButton)
    while (table.firstChild) table.removeChild(table.firstChild)
    table.appendChild(errorState)
  }

  const repairPad = async (errorState: HTMLElement, repairButton: HTMLButtonElement) => {
    try {
      const currentStatements = kb.statementsMatching(undefined, undefined, undefined, padDoc)
      const deletions: typeof currentStatements = []
      const reachable = new Set<string>()
      let current = kb.the(subject, PAD('next')) as NamedNode | null
      while (current && !current.sameTerm(subject) && !reachable.has(current.value)) {
        reachable.add(current.value)
        ;[PAD('next'), ns.sioc('content'), ns.dc('author'), PAD('indent')].forEach(predicate => {
          const statements = kb.statementsMatching(current, predicate, undefined, padDoc)
          if (predicate.sameTerm(PAD('next')) && statements.length > 1) {
            throw new Error('Ambiguous next pointers cannot be repaired automatically. Please edit the RDF in the Source pane.')
          }
          deletions.push(...statements.slice(1))
        })
        current = kb.the(current, PAD('next')) as NamedNode | null
      }
      if (deletions.length === 0) {
        throw new Error('No safe automatic repair was found. Please edit the RDF in the Source pane.')
      }
      // Do not write a sibling backup: its inherited ACL could expose this document.
      if (!updater) throw new Error('No updater is available for Pad repair')
      updater.update(deletions, [], (_uri, ok, errorMessage) => {
        if (!ok) {
          repairButton.disabled = false
          const message = `Pad repair failed: ${errorMessage}`
          errorState.setAttribute('message', message)
          log(message)
          return
        }
        errorState.remove()
        reloadAndSync()
      })
    } catch (error) {
      repairButton.disabled = false
      const message = error instanceof Error ? error.message : String(error)
      errorState.setAttribute('message', message)
      log(message)
    }
  }

  // Ensure that the display matches the current state of the
  // @@ TODO really need to refactor this so that we don't need to cast types
  const sync = function () {
    // var first = kb.the(subject, PAD('next'))
    if (kb.each(subject, PAD('next')).length !== 1) {
      const msg =
        'Pad: Inconsistent data - NEXT pointers: ' +
        kb.each(subject, PAD('next')).length
      log(msg)
      if ((options as notepadOptions).statusArea) {
        ;((options as notepadOptions).statusArea as HTMLElement).textContent +=
          msg
      }
      return
    }
    let row

    // First see which of the logical chunks have existing physical manifestations
    const manif: any = []
    // Find which lines correspond to existing chunks

    for (
      let chunk = kb.the(subject, PAD('next')) as unknown as any;
      !chunk.sameTerm(subject);
      chunk = kb.the(chunk, PAD('next'))
    ) {
      for (let i = 0; i < table.children.length; i++) {
        const tr: any = table.children[i]
        if (tr.firstChild) {
          if (tr.firstChild.subject.sameTerm(chunk)) {
            manif[chunk.uri] = tr.firstChild
          }
        }
      }
    }

    // Remove any deleted lines
    for (let i = table.children.length - 1; i >= 0; i--) {
      row = table.children[i]
      if (!manif[row.firstChild.subject.uri]) {
        table.removeChild(row)
      }
    }
    // Insert any new lines and update old ones
    row = table.firstChild // might be null
    for (
      let chunk = kb.the(subject, PAD('next')) as unknown as any;
      !chunk.sameTerm(subject);
      chunk = kb.the(chunk, PAD('next'))
    ) {
      const text = (kb.any(chunk, ns.sioc('content')) as any).value
      // superstitious -- don't mess with unchanged input fields
      // which may be selected by the user
      if (row && manif[chunk.uri]) {
        const part = row.firstChild
        if (!hasUnsavedLocalEdit(part) && part.conflictBase !== text) {
          if (text !== part.value) {
            part.value = text
          }
          setPartStyle(part)
          part.state = 0 // Clear the state machine
          delete part.lastSent // DEBUG ONLY
          delete part.conflictBase
        }
        row = row.nextSibling
      } else {
        newPartAfter(row, chunk, true) // actually before
      }
    }
  }

  // Refresh the DOM tree

  const refreshTree = function (root) {
    if (root.refresh) {
      root.refresh()
      return
    }
    for (let i = 0; i < root.children.length; i++) {
      refreshTree(root.children[i])
    }
  }

  let reloading = false
  let reloadQueued = false

  const hasPendingChanges = function () {
    return Array.from(table.children as HTMLCollectionOf<HTMLElement>).some(row => {
      const state = (row.firstChild as NotepadPart | null)?.state
      return state === 1 || state === 2 || state === 3 || state === 4
    })
  }

  const checkAndSync = function () {
    log('    reloaded OK')
    clearStatus()
    if (!consistencyCheck()) {
      complain('CONSISTENCY CHECK FAILED')
      showConsistencyError(consistencyIssues())
    } else {
      table.querySelector('solid-ui-error-state')?.remove()
      refreshTree(table)
    }
  }

  const maxRetryTimeout = 60000 // ms
  let refreshRetryTimeout = 1000 // ms
  let refreshRetryTimer: ReturnType<typeof setTimeout> | null = null

  // Coalesced, PATCH-ordered refresh that keeps in-flight local edits.
  const refreshAndSync = function (resourceLogic: { refreshResource: (uri: string) => Promise<{ deleted: boolean }> }) {
    resourceLogic.refreshResource(padDoc.uri).then(changes => {
      refreshRetryTimeout = 1000
      if (changes.deleted) {
        complain('This pad has been deleted: ' + padDoc)
        return
      }
      checkAndSync()
    }, (err: Error) => {
      const status = /Status:\s*(\d+)/.exec(String(err?.message))?.[1]
      if (status) {
        complain('Error ' + status + ' refreshing the pad. Stopped. ' + padDoc)
        return
      }
      complain('Network error refreshing the pad. Retrying in ' + refreshRetryTimeout / 1000)
      if (refreshRetryTimer) return
      refreshRetryTimer = setTimeout(() => {
        refreshRetryTimer = null
        refreshAndSync(resourceLogic)
      }, refreshRetryTimeout)
      refreshRetryTimeout = Math.min(refreshRetryTimeout * 2, maxRetryTimeout)
    })
  }

  const reloadAndSync = function () {
    if (hasPendingChanges()) {
      reloadQueued = true
      return
    }
    const resourceLogic = solidLogicSingleton.resource
    if (typeof resourceLogic?.refreshResource === 'function') {
      refreshAndSync(resourceLogic)
      return
    }
    if (reloading) {
      log('   Already reloading - stop')
      return // once only needed
    }
    reloading = true
    let retryTimeout = 1000 // ms
    const tryReload = function () {
      log('try reload - timeout = ' + retryTimeout)
      if (!updater) {
        throw new Error('no updater')
      }
      updater.reload(updater.store, padDoc, function (ok, message, xhr) {
        reloading = false
        if (ok) {
          checkAndSync()
        } else {
          if ((xhr as any).status === 0) {
            complain(
              'Network error refreshing the pad. Retrying in ' +
                retryTimeout / 1000
            )
            reloading = true
            retryTimeout = retryTimeout * 2
            setTimeout(tryReload, retryTimeout)
          } else {
            complain(
              'Error ' +
                (xhr as any).status +
                'refreshing the pad:' +
                message +
                '. Stopped. ' +
                padDoc
            )
          }
        }
      })
    }
    tryReload()
  }

  const flushQueuedReload = function () {
    if (reloadQueued && !hasPendingChanges()) {
      reloadQueued = false
      reloadAndSync()
    }
  }

  table.refresh = sync // Catch downward propagating refresh events
  table.reloadAndSync = reloadAndSync
  // Re-render from the store after an external refresh (e.g. a resource subscription).
  table.syncFromStore = checkAndSync

  if (!me) log('Warning: must be logged in for pad to be edited')

  if (exists) {
    log('Existing pad.')
    if (consistencyCheck()) {
      sync()
      if (kb.holds(subject, PAD('next'), subject)) {
        // Empty list untenable
        newChunk() // require at least one line
      }
    } else {
      showConsistencyError(consistencyIssues())
    }
  } else {
    // Make new pad
    log('No pad exists - making new one.')
    const insertables = [
      st(subject, ns.rdf('type'), PAD('Notepad'), padDoc),
      st(subject, ns.dc('author'), me, padDoc),
      st(subject, ns.dc('created'), new Date() as any, padDoc),
      st(subject, PAD('next'), subject, padDoc)
    ]

    if (!updater) {
      throw new Error('no updater')
    }
    updater.update(
      [],
      insertables,
      function (
        uri: string | null | undefined,
        ok: boolean,
        errorBody?: string
      ) {
        if (!ok) {
          complain(errorBody || '')
        } else {
          log('Initial pad created')
          newChunk() // Add a first chunck
          // getResults();
        }
      }
    )
  }
  return table
}

/**
 * Get the chunks of the notepad
 * They are stored in a RDF linked list
 */

// @ignore exporting this only for the unit test
export function getChunks (subject: NamedNode, kb: IndexedFormula) {
  const chunks: any[] = []
  for (
    let chunk: any = kb.the(subject, PAD('next'));
    !chunk.sameTerm(subject);
    chunk = kb.the(chunk, PAD('next'))
  ) {
    chunks.push(chunk)
  }
  return chunks
}

/**
 *  Encode content to be put in XML or HTML elements
 */
// @ignore exporting this only for the unit test
export function xmlEncode (str) {
  return str.replace('&', '&amp;').replace('<', '&lt;').replace('>', '&gt;')
}

/**
 * Convert a notepad to HTML
 *   @param { } pad - the notepad
 *   @param {store} pad - the data store
 */
export function notepadToHTML (pad: any, kb: IndexedFormula) {
  const chunks = getChunks(pad, kb)
  let html = '<html>\n  <head>\n'
  const title = kb.anyValue(pad, ns.dct('title'))
  if (title) {
    html += `    <title>${xmlEncode(title)}</title>\n`
  }
  html += '  </head>\n  <body>\n'
  let level = 0

  function increaseLevel (indent) {
    for (; level < indent; level++) {
      html += '<ul>\n'
    }
  }

  function decreaseLevel (indent) {
    for (; level > indent; level--) {
      html += '</ul>\n'
    }
  }
  chunks.forEach((chunk) => {
    const indent = kb.anyJS(chunk, PAD('indent'))
    const rawContent = kb.anyJS(chunk, ns.sioc('content'))
    if (!rawContent) return // seed chunk is dummy
    const content = xmlEncode(rawContent)
    if (indent < 0) {
      // negative indent levels represent heading levels
      decreaseLevel(0)
      const h = indent >= -3 ? 4 + indent : 1 // -1 -> h4, -2 -> h3
      html += `\n<h${h}>${content}</h${h}>\n`
    } else {
      // >= 0
      if (indent > 0) {
        // Lists
        decreaseLevel(indent)
        increaseLevel(indent)
        html += `<li>${content}</li>\n`
      } else {
        // indent 0
        decreaseLevel(indent)
        html += `<p>${content}</p>\n`
      }
    }
  }) // foreach chunk
  // At the end decreaseLevel any open ULs
  decreaseLevel(0)
  html += '  </body>\n</html>\n'
  return html
}
