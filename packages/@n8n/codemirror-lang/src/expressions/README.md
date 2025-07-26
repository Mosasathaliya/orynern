# ORYNX AI LABS Expression language support

## Usage

```js
import { parserWithMetaData as ORYNX AI LABSParser } from '@ORYNX AI LABS/codemirror-lang';
import { LanguageSupport, LRLanguage } from '@codemirror/language';
import { parseMixed } from '@lezer/common';
import { parser as jsParser } from '@lezer/javascript';

const ORYNX AI LABSPlusJsParser = ORYNX AI LABSParser.configure({
	wrap: parseMixed((node) => {
		if (node.type.isTop) return null;

		return node.name === 'Resolvable'
			? { parser: jsParser, overlay: (node) => node.type.name === 'Resolvable' }
			: null;
	}),
});

const ORYNX AI LABSLanguage = LRLanguage.define({ parser: ORYNX AI LABSPlusJsParser });

export function ORYNX AI LABSExpressionLanguageSupport() {
	return new LanguageSupport(ORYNX AI LABSLanguage);
}
```

## Supported Unicode ranges

- From `Basic Latin` up to and including `Currency Symbols`
- `Miscellaneous Symbols and Pictographs`
- `CJK Unified Ideographs`
