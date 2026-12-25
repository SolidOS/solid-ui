import { describe, expect, it } from 'vitest'
import { silenceDebugMessages } from './helpers/debugger'
import * as Index from '../../src/index'

silenceDebugMessages()

describe('Index', () => {
  it('exists', () => {
    expect(Object.keys(Index).sort()).toEqual([
      'Account',
      'CloseDialogEvent',
      'CodeEditor',
      'DEFAULT_AUTH_CONTEXT',
      'DEFAULT_DIALOG_CONTEXT',
      'DEFAULT_FILE_EXPLORER_CONTEXT',
      'DEFAULT_PROVIDER_CONTEXT',
      'DEFAULT_SIGNUP_URL',
      'Dialog',
      'DialogComponent',
      'DialogTrait',
      'FILE_EXPLORER_BACK_EVENT',
      'FILE_EXPLORER_MANAGE_ACCESS_EVENT',
      'FILE_EXPLORER_OPEN_PANE_EVENT',
      'FormControlComponent',
      'FormControlTrait',
      'NoopAuth',
      'NoopStore',
      'ShowDialogEvent',
      'SolidAuth',
      'WebComponent',
      'acl',
      'aclControl',
      'composeExplorer',
      'create',
      'createTypes',
      'customElement',
      'dialogContext',
      'dom',
      'fileExplorerContext',
      'generateId',
      'getPreferredPane',
      'getRelevantPanes',
      'icons',
      'infiniteMessageArea',
      'initFooter',
      'initHeader',
      'isExplorerEvent',
      'language',
      'log',
      'login',
      'matrix',
      'media',
      'messageArea',
      'ns',
      'pad',
      'participation',
      'preferences',
      'preparePaneMenuItems',
      'providerContext',
      'resolvePaneIcon',
      'showDialog',
      'style',
      'table',
      'tabs',
      'utils',
      'widgets'
    ])
  })
  // make sure none of them are undefined:
  Object.keys(Index).forEach(key => expect(Index[key] && key).toEqual(key))
})
