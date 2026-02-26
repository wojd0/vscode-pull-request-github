/*---------------------------------------------------------------------------------------------
 *  Copyright (c) Microsoft Corporation. All rights reserved.
 *  Licensed under the MIT License. See License.txt in the project root for license information.
 *--------------------------------------------------------------------------------------------*/
'use strict';

import * as vscode from 'vscode';
import { ActivePullRequestTool } from './activePullRequestTool';
import { FetchIssueTool } from './fetchIssueTool';
import { FetchLabelsTool } from './fetchLabelsTool';
import { FetchNotificationTool } from './fetchNotificationTool';
import { OpenPullRequestTool } from './openPullRequestTool';
import { PullRequestStatusChecksTool } from './pullRequestStatusChecksTool';
import { SearchTool } from './searchTools';
import { CredentialStore } from '../../github/credentials';
import { RepositoriesManager } from '../../github/repositoriesManager';

type RegisterTool = typeof vscode.lm.registerTool;

export function registerTools(context: vscode.ExtensionContext, credentialStore: CredentialStore, repositoriesManager: RepositoriesManager) {
	const registerTool = (vscode.lm as unknown as { registerTool?: RegisterTool }).registerTool;
	if (!registerTool) {
		return;
	}
	registerFetchingTools(context, credentialStore, repositoriesManager, registerTool);
	registerSearchTools(context, credentialStore, repositoriesManager, registerTool);
	context.subscriptions.push(registerTool(ActivePullRequestTool.toolId, new ActivePullRequestTool(repositoriesManager)));
	context.subscriptions.push(registerTool(OpenPullRequestTool.toolId, new OpenPullRequestTool(repositoriesManager)));
	context.subscriptions.push(registerTool(PullRequestStatusChecksTool.toolId, new PullRequestStatusChecksTool(credentialStore, repositoriesManager)));
}

function registerFetchingTools(context: vscode.ExtensionContext, credentialStore: CredentialStore, repositoriesManager: RepositoriesManager, registerTool: RegisterTool) {
	context.subscriptions.push(registerTool(FetchIssueTool.toolId, new FetchIssueTool(credentialStore, repositoriesManager)));
	context.subscriptions.push(registerTool(FetchLabelsTool.toolId, new FetchLabelsTool(credentialStore, repositoriesManager)));
	context.subscriptions.push(registerTool(FetchNotificationTool.toolId, new FetchNotificationTool(credentialStore, repositoriesManager)));
}

function registerSearchTools(context: vscode.ExtensionContext, credentialStore: CredentialStore, repositoriesManager: RepositoriesManager, registerTool: RegisterTool) {
	context.subscriptions.push(registerTool(SearchTool.toolId, new SearchTool(credentialStore, repositoriesManager)));
}
