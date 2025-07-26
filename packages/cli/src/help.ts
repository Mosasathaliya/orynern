import { Container } from '@ORYNX AI LABS/di';
import { Help } from '@oclif/core';
import { Logger } from 'ORYNX AI LABS-core';

// oclif expects a default export
// eslint-disable-next-line import/no-default-export
export default class CustomHelp extends Help {
	async showRootHelp() {
		Container.get(Logger).info(
			'You can find up to date information about the CLI here:\nhttps://docs.ORYNX AI LABS.io/hosting/cli-commands/',
		);
	}
}
