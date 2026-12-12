import type { NamedNode } from 'rdflib'
import type { SolidLogic } from 'solid-logic'
import { error } from '@/lib/debug'
import { showDialog } from '@/lib/dialogs'
import DeleteResourceDialog from './DeleteResourceDialog'
import MessageDialog from '@/components/message-dialog'

interface DeleteResourceOptions {
  logic: SolidLogic['resource']
  subject: NamedNode
  resourceName: string
  isContainer: boolean
  eventTarget: EventTarget
  onPendingChange?: (pending: boolean) => void
  onSuccess?: () => void
  onError?: (error: unknown) => void
}

const pendingDeletions = new WeakMap<SolidLogic['resource'], Set<string>>()

export function requestResourceDeletion ({
  logic, subject, resourceName, isContainer, eventTarget, onPendingChange, onSuccess, onError
}: DeleteResourceOptions) {
  let pending = pendingDeletions.get(logic)
  if (!pending) {
    pending = new Set<string>()
    pendingDeletions.set(logic, pending)
  }
  if (pending.has(subject.uri)) return
  pending.add(subject.uri)
  const pendingResources = pending

  try {
    showDialog(DeleteResourceDialog, {
      props: {
        resourceName,
        isContainer,
        onConfirm: async () => {
          onPendingChange?.(true)
          try {
            await logic.recursiveDelete(subject)
            onSuccess?.()
            eventTarget.dispatchEvent(new CustomEvent('solid-resource-deleted', {
              detail: { resource: subject },
              bubbles: true,
              composed: true
            }))
          } catch (err) {
            error(`Failed to delete ${resourceName}`, err)
            onError?.(err)
            throw err
          } finally {
            pendingResources.delete(subject.uri)
            onPendingChange?.(false)
          }
        }
      },
      onClose: confirmed => {
        if (!confirmed) {
          pendingResources.delete(subject.uri)
          return
        }

        showDialog(MessageDialog, {
          props: {
            title: 'Resource deleted',
            message: `Deleted "${resourceName}"${isContainer ? ' and all of its contents' : ''}.`
          }
        })
      }
    })
  } catch (err) {
    pendingResources.delete(subject.uri)
    throw err
  }
}
