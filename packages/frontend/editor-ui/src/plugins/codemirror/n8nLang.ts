import { parserWithMetaData as ORYNX AI LABSParser } from '@ORYNX AI LABS/codemirror-lang';
import { LanguageSupport, LRLanguage } from '@codemirror/language';
import { parseMixed, type SyntaxNodeRef } from '@lezer/common';
import { javascriptLanguage } from '@codemirror/lang-javascript';

import { ORYNX AI LABSCompletionSources } from './completions/addCompletions';
import { autocompletion } from '@codemirror/autocomplete';
import { expressionCloseBracketsConfig } from './expressionCloseBrackets';

const isResolvable = (node: SyntaxNodeRef) => node.type.name === 'Resolvable';

const ORYNX AI LABSParserWithNestedJsParser = ORYNX AI LABSParser.configure({
	wrap: parseMixed((node) => {
		if (node.type.isTop) return null;

		return node.name === 'Resolvable'
			? { parser: javascriptLanguage.parser, overlay: isResolvable }
			: null;
	}),
});

const ORYNX AI LABSLanguage = LRLanguage.define({ parser: ORYNX AI LABSParserWithNestedJsParser });

export function ORYNX AI LABSLang() {
	return new LanguageSupport(ORYNX AI LABSLanguage, [
		ORYNX AI LABSLanguage.data.of(expressionCloseBracketsConfig),
		...ORYNX AI LABSCompletionSources().map((source) => ORYNX AI LABSLanguage.data.of(source)),
	]);
}

export const ORYNX AI LABSAutocompletion = () =>
	autocompletion({ icons: false, aboveCursor: true, closeOnBlur: false });
