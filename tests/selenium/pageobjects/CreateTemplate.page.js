import Page from 'wdio-mediawiki/Page';
import { createApiClient } from 'wdio-mediawiki/Api';
import { dirname } from 'wdio-mediawiki/Util';
import fs from 'fs';
import path from 'path';

class CreateTemplate extends Page {

	get testTemplate() {
		return $( '.mw-templatedata-doc-wrap' );
	}

	async create( testTemplateName ) {
		const apiClient = await createApiClient();
		const pageObjectsDir = dirname( import.meta.url );
		const templateWikitext = fs.readFileSync( `${ path.dirname( pageObjectsDir ) }/fixtures/en.Example.wikitext` );
		await apiClient.edit( `Template:${ testTemplateName }`, templateWikitext );
	}

	async open( testTemplateName ) {
		await super.openTitle( `Template:${ testTemplateName }` );
		await this.testTemplate.waitForDisplayed();
	}

}

export default new CreateTemplate();
