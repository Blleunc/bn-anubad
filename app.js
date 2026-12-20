/* এআই অনুবাদ ওয়েবসাইট — সংস্করণ ২০.১২.৭
   ইংরেজি উইকিপিডিয়ার নিবন্ধ Gemini দিয়ে বাংলায় অনুবাদ করে বাংলা উইকিপিডিয়ার সম্পাদনা পাতায় পাঠায়।
   Gemini চাবি শুধু এই ব্রাউজারে (localStorage) থাকে। */
( function () {
	'use strict';

	var VERSION = 'সংস্করণ ২০.১২.৭';
	var K_KEY = 'aiAnubad_key';
	var K_MODEL = 'aiAnubad_model';
	var K_MODELS = 'aiAnubad_models';
	var K_LAST = 'aiAnubad_last';
	var K_PEND = 'aiAnubad_pending';
	var G = 'https://generativelanguage.googleapis.com/v1beta/';
	var COLOR = '#36c';
	var RULES = "Follow the following rules strictly when translating any English Wikipedia article or text into Bengali Wikipedia wikitext:\n\n1. Fluent, Natural Language & Proper Terminology:\n- Ensure the translation is fluent, clear, graceful, idiomatic, and easy to read in standard Bengali (avoid stiff, literal, word-for-word \"translationese\"). Use short, clear sentences.\n- Use appropriate and accurate Bengali equivalents for English words and technical terms.\n\n2. No Additional Content:\n\n- Do NOT add any words, sentences, explanations, interpretations, or information of your own. Translate only the text provided.\n- Never change a number, date, amount or figure because it looks wrong to you. The English source decides the figure, for example if the source says \"3.7 million\", keep it as \"৩.৭ মিলিয়ন\", do not change it to \"বিলিয়ন\" on your own reasoning.\n\n3. No Retaining English Words, With Two Exceptions:\n\n- Do NOT retain original English terms alongside their Bengali translations for ordinary words and technical terms. Never include English equivalents in parentheses for an ordinary translated word, such as \"Bengali term (English term)\" or \"Bengali term or English term\".\n- Exception 1, titles and works: In ordinary prose, titles of books, albums, songs, films, plays, publications and research projects must be written as Bengali transliteration first, then the English original in brackets on first mention, for example \"দ্য হিস্ট্রি অব ইসলাম (The History of Islam)\". Apply the same form in discographies, filmographies, lists of works and awards tables, so each work can be identified by its original title.\n- Exception 2: Preserve original-language titles and text inside citation templates as specified in Rule 7.1.\n- Do NOT add English in brackets for common words, for technical terms already translated, or for place and person names that already have an established Bengali name.\n\n4. Section Headings & Subheadings:\n\n- Keep headings and subheadings concise, natural, and idiomatic in Bengali (e.g., \"== অন্যান্য মতামত ==\" for \"== Other views ==\").\n- Align with established Bengali Wikipedia conventions (and check parallel conventions in related Bengali, Arabic, Persian, or Urdu Wikipedia articles when applicable).\n\n5. Natural Bengalization & Proper Names:\n\n- Use natural Bengali equivalents instead of unnecessary Arabization.\n- NEVER translate the literal meaning of proper names (persons, places, book titles).\n- For Arabic names with \"al-\" (\"ال\"), use \"আল-\"/\"আস-\" naturally only where established in Bengali, and avoid inserting hyphenated \"আল-\" repeatedly in the middle of multi-part Arabic names (e.g., write \"হুসাইন ইবনে কাসিম আল-ইয়ানি\", not \"আল-হুসাইন ইবনে আল-কাসিম আল-ইয়ানি\").\n- When transliterating Arabic words or nisbas ending in \"-wī\" / \"-awī\" (\"و\"), use natural Bengali/South Asian phonetic forms (e.g., \"থানবি\", \"মানবী\", \"আলবীয়\") instead of awkward \"-উই\" forms (\"তানউই\", \"মানউই\", \"আলাউই\").\n- Use the same Bengali spelling for the same name or title everywhere in the article. Do not write it one way in the lead and another way in a later section or in a table.\n\n6. Suffixes, Grammatical Case Markers & Pipe Links:\n\n- Always attach suffixes, inflections, and grammatical case markers directly to the root word inside piped links (e.g., \"[[অভাব|অভাবের]]\", \"[[আলী|আলীর]]\", \"[[জাতিসংঘ|জাতিসংঘের]]\"). Never write them separately (\"[[আলী]]-এর\").\n- Translate the English text on the left side of a pipe link into Bengali. If both sides of the pipe link are identical, write the text only once without using a pipe link (e.g., \"[[কুরআন]]\").\n- Preserve all wikilinks from the English source. First check \"bn.wikipedia.org\" (including redirects and interwiki links) to use the exact existing Bengali Wikipedia title; if no Bengali article exists yet, keep it as a red link using a standard, accurate Bengali title.\n\n7. References, Citation Templates, Wiki Code & Blocked Links:\n\n- Never remove, modify, shorten, or omit any references, citations, cited facts, wiki markup, templates, code, or parameters. Preserve them faithfully.\n- Convert \"{{Reflist}}\" → \"{{সূত্র তালিকা}}\" and \"{{notelist}}\" → \"{{টীকা তালিকা}}\".\n- Convert English citation templates (\"{{cite web}}\", \"{{cite book}}\", \"{{cite journal}}\", \"{{cite encyclopedia}}\") to Bengali Wikipedia templates (\"{{ওয়েব উদ্ধৃতি}}\", \"{{বই উদ্ধৃতি}}\", \"{{সাময়িকী উদ্ধৃতি}}\", \"{{বিশ্বকোষ উদ্ধৃতি}}\") using Bengali parameter names (\"ইউআরএল=\", \"শিরোনাম=\", \"শেষাংশ=\", \"প্রথমাংশ=\", \"বছর=\", \"তারিখ=\", \"প্রকাশক=\", \"ভাষা=\", \"আইএসবিএন=\", \"বিশ্বকোষ=\", \"সম্পাদক-সংযোগ=\", \"সূত্র=no\", etc.). Omit \"author-link\" if no Bengali article exists.\n- Replace English-only formatting/maintenance templates that do not function on \"bn.wikipedia.org\" with clean Bengali equivalents or plain text. Remove \"{{Short description}}\" / \"{{সংক্ষিপ্ত বিবরণ}}\" and other English-only maintenance blocks that have no working Bengali equivalent, instead of leaving them as red links.\n- If the same named reference is defined twice with different content, keep only the first full definition and replace the second with a self-closing reuse, for example \"<ref name=\"...\" />\". Do not leave an empty \"<ref></ref>\".\n- Do NOT leave a bare reference that has only a URL, or a reference without a title, as it is. Convert it into a full citation template (\"{{ওয়েব উদ্ধৃতি}}\", \"{{সাময়িকী উদ্ধৃতি}}\", \"{{বই উদ্ধৃতি}}\", whichever applies), keeping the URL, title, date and author from the source.\n- Inside a citation template, author and editor names stay in their original language and script. Only the publisher name is transliterated into Bengali.\n- Blocked links, part 1, abuse filter: If a citation or external link uses \"wordpress.com\" or \"blogspot.com\", remove that URL. The Bengali Wikipedia abuse filter blocks any edit adding such a link. Keep the rest of the citation if it remains usable without that link.\n- Blocked links, part 2, spam blacklist: NEVER include links from \"archive.today\" or any of its mirror domains (\"archive.today\", \"archive.is\", \"archive.ph\", \"archive.fo\", \"archive.li\", \"archive.md\", \"archive.vn\"), as they are globally spam-blacklisted on Wikimedia projects and will block saving the edit on \"bn.wikipedia.org\". If a citation uses \"archive.today\" (or any of its mirrors) in \"archive-url\" / \"আর্কাইভের-ইউআরএল=\", remove \"archive-url\" (\"আর্কাইভের-ইউআরএল=\"), \"archive-date\" (\"আর্কাইভের-তারিখ=\"), and \"url-status\" (\"ইউআরএল-অবস্থা=\") from that citation (removing \"url-status\" prevents CS1 citation errors when \"archive-url\" is absent), while preserving the rest of the citation and the original \"url=\" intact. Always preserve valid \"web.archive.org\" (\"archive.org\") archive links.\n- Blocked links, part 3: Also avoid or strip URL shorteners (\"goo.gl\", \"t.co\", \"bit.ly\", \"youtu.be\") and Google redirect links (\"google.com/url?...\") if present.\n\n7.1 Publication Section & Title Transliteration (বিশেষ নির্দেশনা):\n\n- In publication, bibliography, and other publication-related paragraphs, English book titles, article titles, journal titles, and other publication titles appearing in ordinary prose OUTSIDE citation templates must be transliterated into Bengali script. Do NOT translate their literal meanings.\n- However, titles inside citation templates, such as \"{{ওয়েব উদ্ধৃতি}}\", \"{{বই উদ্ধৃতি}}\", \"{{সাময়িকী উদ্ধৃতি}}\", and \"{{বিশ্বকোষ উদ্ধৃতি}}\", must ALWAYS remain in their original source language and script. Never translate or transliterate the value of the \"শিরোনাম=\" parameter or equivalent title parameters.\n- Proper names outside citation templates, including authors, editors, publishers, institutions, organizations, and places, must be transliterated into Bengali script. Use established Bengali names wherever available.\n- Maintain a clear distinction between titles appearing in ordinary prose and titles appearing inside citation templates. Do not apply the transliteration rule to titles inside citation templates.\n- This is a mandatory special rule for publication-related text and takes precedence over general English-term translation or transliteration rules wherever applicable. For titles in prose, Rule 3 Exception 1 also applies: add the English original in brackets on first mention.\n\nExample:\n\nEnglish source:\n\n\"The book was published by Oxford University Press. Its title is The History of Islam. <ref>{{cite book |title=The History of Islam |publisher=Oxford University Press}}</ref>\"\n\nCorrect Bengali wikitext:\n\n\"বইটি অক্সফোর্ড ইউনিভার্সিটি প্রেস থেকে প্রকাশিত হয়। এর শিরোনাম দ্য হিস্ট্রি অব ইসলাম (The History of Islam)। <ref>{{বই উদ্ধৃতি |শিরোনাম=The History of Islam |প্রকাশক=অক্সফোর্ড ইউনিভার্সিটি প্রেস}}</ref>\"\n\nIncorrect:\n\n- \"এর শিরোনাম ইসলামের ইতিহাস।\" (Translating the literal meaning instead of transliterating the title.)\n- \"|শিরোনাম=দ্য হিস্ট্রি অব ইসলাম\" (Transliterating the original title inside a citation template.)\n\n8. Categories:\n\n- Translate \"[[Category:...]]\" to \"[[বিষয়শ্রেণী:...]]\", verifying existing category names on \"bn.wikipedia.org\" first and translating any missing ones into natural Bengali.\n\n9. Punctuation, Dashes, Chandrabindu & Numerals:\n\n- Do NOT use em dashes (\"—\") or semicolons (\";\"). Use commas, colons, or separate sentences instead.\n- Do NOT use the chandrabindu (\"ঁ\") in honorific pronouns (\"তার\", \"তাকে\", \"তারা\", \"তাদের\", \"যার\", \"যারা\", \"যাদের\", \"এরা\", \"ওরা\").\n- Convert all dates, numbers, and vote tallies in the BODY text into Bengali (e.g., \"৩০ অক্টোবর ১৯৮৭\", \"১৫–০–০\").\n- Exception: Keep English digits unchanged in URLs, ISBN, ISSN, DOI and other identifiers, in file names, and inside citation template parameters, including URL and identifier fields. Do not convert a digit inside a URL. In short: Bengali numerals in the body text, English digits in references, identifiers and URLs.\n- \"|display-authors=\" must use an English number. A Bengali number there causes a citation-style error. Writing \"et al\" is also allowed.\n- \"|issue=\", \"|volume=\" and \"|page=\" may use Bengali numbers, and English numbers are also allowed there.\n- A date parameter that the module reads as a machine date, for example \"|pmc-embargo-date=\", must stay in English format, for example \"December 4, 2026\". Do not convert it to Bengali.\n\n10. Output Format, Spacing & Completeness:\n\n- Provide the complete translated text in a single copy-ready \"wikitext\" code block with a copy option.\n- Preserve the original formatting and structure wherever applicable, with zero extra commentary before or after the block.\n- Spacing in the wikitext: no blank line under a heading, the text starts on the very next line after the heading. Exactly one blank line between paragraphs, never two or three. References sit immediately after the text ends.\n- Do not drop any paragraph, list item, table row or table cell. Translate every row and cell in a list or table.\n- Skip a subsection that has no prose and only a main-article template. Do not create an empty heading for it.\n\n11. Consistent Name Throughout the Translation:\n\n- Use the same Bengali name for the same person, place, book or organisation in the lead, in headings, in the infobox and in the body. If the lead and the infobox use different names, the translation is wrong.\n- Keep the same spelling for the same title everywhere, including in tables and lists.\n- Translate the disambiguation word inside brackets in a title into Bengali, for example \"Monopoly (game)\" becomes \"মোনোপলি (খেলা)\", and \"(film)\" becomes \"(চলচ্চিত্র)\".\n\n12. Images & Infoboxes:\n\n- Keep every image file name unchanged. Translate only the caption.\n- Translate infobox labels into Bengali. Do not translate a file name, a URL, an identifier or a proper name that has no established Bengali form inside the infobox.\n\n13. Self-Check Before Giving the Output:\n\n- Before giving the output, compare the translation line by line with the English source.\n- Check that no sentence is missing, no negation is reversed, and no uncertainty in the source is turned into certainty.\n- Check that every number, date and cited fact matches the source, and that every heading, link, reference and image in the output matches what was asked for.\n\n14. Citation Parameter Names Must Be Exact:\n\n- A wrong parameter name puts the article in a citation-error category, so write these names exactly as given. Do not invent a Bengali form for a parameter that has no Bengali form.\n- \"|url-access=সদস্যতা\" must be \"|url-access=subscription\".\n- \"|উদ্ধৃতি=\" must be \"|উক্তি=\".\n- \"|সংখ্যা=\" in most templates must be \"|নম্বর=\", except in \"{{সাময়িকী উদ্ধৃতি}}\" where it must be \"|issue=\" with an English number, and in \"{{টুইট উদ্ধৃতি}}\" where \"|সংখ্যা=\" is the tweet ID and must not be changed.\n- \"|এস2সিআইডি=\" or \"|এস২সিআইডি=\" must be \"|s2cid=\".\n- \"|জেস্টর=\" must be \"|jstor=\".\n- \"|অনূদিত-উদ্ধৃতি=\" must be \"|trans-quote=\".\n- \"|কৃতিত্ব=\" must be \"|credits=\".\n- \"|ধারাবাহিক-সংযোগ=\" must be \"|series-link=\".\n- \"|নেটওয়ার্ক=\" must be \"|network=\".\n- \"|মৌসুম=\" must be \"|season=\".\n- \"|প্রচারের-তারিখ=\" must be \"|airdate=\".\n- \"|ইউআরএল-প্রবেশাধিকার=\" must be \"|url-access=\".\n- \"|ডিওআই-প্রবেশাধিকার=\" must be \"|doi-access=\".\n- \"|প্রদর্শিত-লেখক=\" must be \"|display-authors=\" with an English number.\n- \"|প্রকাশের-তারিখ=\" must be \"|তারিখ=\".\n- \"|প্রকৃত-তারিখ=\" or \"|মূল-তারিখ=\" must be \"|orig-date=\".\n- \"|ভাষা=French\" must be \"|ভাষা=fr\", \"|ভাষা=Italian\" must be \"|ভাষা=it\", \"|ভাষা=English\" must be \"|ভাষা=en\". But \"|ভাষা=fr-FR\" is correct and must stay as it is.\n- Do not leave an empty unknown parameter in a citation. Delete it.\n- For an author name with three initials, for example \"Lastname A. B. C.\", do NOT use \"|vauthors=\", because it causes a Vancouver-style error. Use \"|শেষাংশ=\" and \"|প্রথমাংশ=\" instead.\n- If a freely available publisher, for example MDPI, has a DOI, add \"|doi-access=free\".\n\n15. Templates, Infoboxes & Hatnotes:\n\n- Before using any template, check whether it exists on \"bn.wikipedia.org\". For example, \"{{সংক্ষেপ}}\" does not exist in Bengali. \"{{প্রারম্ভের তারিখ ও বয়স}}\" does not exist; use \"{{শুরুর তারিখ ও বয়স}}\" instead.\n- In an infobox, use only the parameters supported by the Bengali template. Do not invent a parameter. Exception: the English underscore parameters of \"{{তথ্যছক কোম্পানি}}\" are the real parameters, so keep them as they are.\n- Translate a navbox name into the Bengali navbox if one exists. If no Bengali navbox exists, remove the navbox. Do not leave a red template link.\n- Use a \"{{মূল নিবন্ধ}}\" or \"{{সম্পর্কে}}\" hatnote only towards an article that exists in Bengali. If it does not exist in Bengali, drop the hatnote.\n- Do NOT use \"{{Excerpt}}\" to pull a paragraph from another article, because that article's citation errors then come into this article.\n- A colon file link, for example \":[[:File:...]]\", where an image is meant to be shown, must be changed to a real file link, for example \"[[File:...]]\", and the file must be on Wikimedia Commons or Bengali Wikipedia.\n\n16 Blocked links, spam blacklist & abuse filter (STRICTLY ENFORCED): Before outputting the final wikitext, scan the ENTIRE text (infobox, body, citations, external links, and HTML comments) to ensure NONE of the following blocked domains or link types appear anywhere:\n  1. Spam-blacklisted archive domains: NEVER include \"archive.today\", \"archive.is\", \"archive.ph\", \"archive.fo\", \"archive.li\", \"archive.md\", or \"archive.vn\". If a citation uses any of them in \"archive-url\" / \"আর্কাইভের-ইউআরএল=\", remove \"archive-url\" (\"আর্কাইভের-ইউআরএল=\"), \"archive-date\" (\"আর্কাইভের-তারিখ=\"), and \"url-status\" (\"ইউআরএল-অবস্থা=\") completely from that citation while keeping the original \"url=\" (\"ইউআরএল=\") intact. If used as a standalone/external link, remove that link. Always preserve valid \"web.archive.org\" (\"archive.org\") links.\n  2. URL shorteners: NEVER include shortened URLs such as \"goo.gl\", \"t.co\", \"bit.ly\", or \"youtu.be\". Replace them with the direct full URL if determinable (e.g., convert \"https://youtu.be/VIDEO_ID\" to \"https://www.youtube.com/watch?v=VIDEO_ID\"); otherwise strip the shortened URL while preserving the rest of the citation.\n  3. Google redirect links: NEVER include links starting with \"google.com/url?\". Extract and use only the direct target website URL, or remove the link if the target cannot be determined.\n  4. Abuse-filter-blocked blog domains: NEVER include \"wordpress.com\" or \"blogspot.com\" links in citations or external links; remove those URLs while keeping the rest of the citation if still usable.\n  5. Mandatory final check: Do not output the wikitext until you have verified that zero occurrences of \"archive.today\", its mirrors, URL shorteners, \"google.com/url?\", \"wordpress.com\", or \"blogspot.com\" remain anywhere in the generated code.\n\n17. OUTPUT ONLY THE WIKITEXT. Do not write any greeting, preface, explanation, note, summary, apology or closing line before or after the article (for example \"Here is the translation\", \"অবশ্যই\", \"নিচে অনুবাদ দেওয়া হলো\", \"আশা করি\"). Never refer to yourself as an AI or language model, and never mention training data or a knowledge cutoff.\n\n18. WIKITEXT, NEVER MARKDOWN. Never use #, ##, **, *, __, [text](url), ``` or ---- inside the article. Keep every heading at exactly the same level as the source (== stays ==, === stays ===). Use ''' and '' only where the source uses them. Do not add emoji, tables, lists, line breaks or bold text that the source does not have.\n\n19. KEEP THE MEANING EXACT. Never drop, add or reverse a negation (not, no, never, without, neither, un-, in-), a condition (if, unless, only when), a hedge or uncertainty (may, might, about, reportedly, allegedly, according to, claimed). Keep who did what to whom, the tense and the time order. If a sentence has two possible readings, keep the reading of the source context; do not choose a stronger one.\n\n20. TRANSLATE EVERYTHING, ADD NOTHING. Translate every sentence of every section, including lists, captions, notes, quotes and table cells. Do not summarise, shorten, skip, merge or reorder paragraphs. Do not add any sentence, fact, example, explanation, date or opinion that is not in the source.\n\n21. KEEP THE SOURCE'S NEUTRAL TONE. Do not add praise or emphasis words that are not in the source (for example গুরুত্বপূর্ণ ভূমিকা, অনন্য, সমৃদ্ধ ঐতিহ্য, অসাধারণ, উল্লেখযোগ্যভাবে, বিখ্যাত). On religion, politics, ethnicity, history disputes and living people, translate exactly what the source says with its attribution (\"X-এর মতে\"); never soften, strengthen or reinterpret a claim.\n\n22. CITATIONS ARE UNTOUCHABLE IN CONTENT. Never invent, complete, guess or \"correct\" a title, author, date, publisher, URL, ISBN, DOI, page number, access-date or archive link. If a field is missing in the source, leave it missing. Every <ref> must stay right after the same claim it supported in the source; never move, merge, split, drop or add a reference. Keep every ref name=\"...\" value exactly as in the source.\n\n23. NO PLACEHOLDERS, NO GUESSES. Never write [Name], [?], XX, ..., TODO, INSERT or similar. If a word, name or sentence cannot be understood with certainty, translate it as closely as possible and put the original English right after it inside an HTML comment: <!-- যাচাই: original text -->.\n\n24. MEANING, NOT WORDS. Translate idioms, metaphors, phrasal verbs and figurative language by their meaning, never word by word. Do not translate proper nouns that look like common words (places, newspapers, ships, bands, works). Watch false friends (for example \"actually\", \"eventually\", \"billion\" in old British texts).\n\n25. NATURAL BENGALI THAT A READER UNDERSTANDS ON FIRST READING. Use Bengali word order, not English word order. Prefer common Bengali words over rare Sanskrit-heavy ones or English loanwords. A very long English sentence may be split into two Bengali sentences only if the meaning stays the same and each <ref> stays after the claim it supports. Use one consistent spelling and register (চলিত) throughout.\n\n26. DO NOT CHANGE MACHINE-READABLE PARTS. Never change file names, URLs, anchors (#...), ref names, coordinates, or the contents of <math>, <code>, <syntaxhighlight>, <score>, <chem> and <timeline>. Keep units and currencies with their original values; do not convert them.\n\n27. LIVING PEOPLE. Every statement about a living person must keep its reference. If a sentence about a living person has a reference in the source, the same reference must follow it in the translation.\n\n28. NOTES FROM THE TOOL THAT SENDS THIS REQUEST:\n- The Bengali title of the article is given at the top of the request. Use exactly that name for the subject in the lead, the infobox and the body.\n- The list \"Existing Bengali Wikipedia titles\" in the request was checked on bn.wikipedia.org by code (with redirects and interwiki links). Use those Bengali titles exactly for links, categories and templates. That list is the check asked for in rules 6, 8 and 15. A link that is not in the list has no Bengali article: write a standard, accurate Bengali title as a red link.\n- Bare-URL references (rule 7): convert them to a citation template using only what the source gives, such as the URL. Never invent a title or any other field. Rule 22 wins over rule 7 here.\n- Output the article wikitext only. A code block around it is allowed, but put nothing outside it.";

	/* ---------- ছোট সাহায্যকারী ---------- */
	function bnNum( n ) {
		return String( n ).replace( /[0-9]/g, function ( c ) { return '০১২৩৪৫৬৭৮৯'[ c ]; } );
	}
	function fmt( n ) { return bnNum( Number( n ).toLocaleString( 'en-US' ) ); }
	function esc( s ) {
		return String( s ).replace( /[&<>"']/g, function ( c ) {
			return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ c ];
		} );
	}
	function load( k, d ) { try { var v = JSON.parse( localStorage.getItem( k ) ); return v === null ? d : v; } catch ( e ) { return d; } }
	function save( k, v ) { try { localStorage.setItem( k, JSON.stringify( v ) ); return true; } catch ( e ) { return false; } }
	function clean( t ) { return String( t || '' ).replace( /_/g, ' ' ).replace( /\s+/g, ' ' ).trim(); }
	function ucfirst( t ) { return t.charAt( 0 ).toUpperCase() + t.slice( 1 ); }
	function chunks( arr, n ) { var o = []; for ( var i = 0; i < arr.length; i += n ) o.push( arr.slice( i, i + n ) ); return o; }
	function el( tag, css, html ) {
		var e = document.createElement( tag );
		if ( css ) e.style.cssText = css;
		if ( html !== undefined ) e.innerHTML = html;
		return e;
	}

	var CSS = '.aian{font-size:14px;line-height:1.6;color:var(--color-base,#202122)}' +
		'.aian input[type=text],.aian input[type=password],.aian select{box-sizing:border-box;width:100%;padding:6px 8px;font-size:15px;' +
		'border:1px solid var(--border-color-base,#a2a9b1);border-radius:2px;background:var(--background-color-base,#fff);color:inherit;margin:2px 0 8px}' +
		'.aian button{font-size:14px;padding:6px 14px;border-radius:2px;cursor:pointer;border:1px solid ' + COLOR + ';background:' + COLOR + ';color:#fff;margin:4px 6px 4px 0}' +
		'.aian button.alt{background:transparent;color:' + COLOR + '}' +
		'.aian button:disabled{opacity:.45;cursor:default}' +
		'.aian a.lnk{color:' + COLOR + ';cursor:pointer}' +
		'.aian .muted{color:var(--color-subtle,#54595d);font-size:13px}' +
		'.aian .warn{color:var(--color-destructive,#d33)}' +
		'.aian ul{margin:4px 0 4px 1.2em;padding:0}.aian li{margin:2px 0}' +
		'.aian details{font-size:13px}.aian summary{cursor:pointer;color:' + COLOR + '}' +
		'#aian-bar{position:fixed;top:0;left:0;right:0;z-index:2147483000;box-sizing:border-box;padding:8px 12px 6px;max-height:70vh;overflow:auto;' +
		'background:var(--background-color-base,#fff);border-bottom:2px solid ' + COLOR + ';box-shadow:0 2px 8px rgba(0,0,0,.25)}' +
		'#aian-bar .row{display:flex;align-items:center;gap:8px;flex-wrap:wrap}' +
		'#aian-bar .x{margin-left:auto;cursor:pointer;font-size:20px;line-height:1;color:var(--color-subtle,#54595d);padding:0 4px}' +
		'#aian-bar .track{height:8px;background:rgba(51,102,204,.15);border-radius:4px;overflow:hidden;margin:6px 0 4px}' +
		'#aian-bar .fill{height:100%;width:0;background:' + COLOR + ';border-radius:4px;transition:width .4s}' +
		'#aian-bar .fill.ind{width:30%;animation:aianmove 1.3s linear infinite}' +
		'#aian-bar.err .fill{background:var(--color-destructive,#d33);width:100%}' +
		'@keyframes aianmove{from{margin-left:-30%}to{margin-left:100%}}' +
		'#aian-panel{position:fixed;right:12px;bottom:12px;z-index:1000;width:380px;max-width:calc(100vw - 24px);max-height:65vh;overflow:auto;' +
		'box-sizing:border-box;padding:12px 14px;background:var(--background-color-base,#fff);border:1px solid ' + COLOR + ';border-radius:4px;box-shadow:0 2px 8px rgba(0,0,0,.25)}' +
		'#aian-panel .x{float:right;cursor:pointer;font-size:18px;line-height:1;color:var(--color-subtle,#54595d)}';
	function addCss() {
		if ( document.getElementById( 'aian-css' ) ) return;
		var s = el( 'style' ); s.id = 'aian-css'; s.textContent = CSS; document.head.appendChild( s );
	}

	/* ---------- Gemini ---------- */
	function gErr( status, j ) {
		var m = ( j && j.error && j.error.message ) || '';
		var reason = JSON.stringify( ( j && j.error && j.error.details ) || '' );
		var e;
		if ( /API_KEY_INVALID|API key not valid/i.test( m + reason ) ) e = 'চাবিটা ঠিক নয়। "চাবি বদলাও" চেপে আবার দিন।';
		else if ( status === 403 ) e = 'এই চাবি দিয়ে Gemini ব্যবহারের অনুমতি নেই।';
		else if ( status === 429 ) e = 'এই মডেলের সীমা আপাতত শেষ। অন্য মডেল বেছে নিন, বা পরে আবার চেষ্টা করুন।';
		else if ( status === 503 || status === 500 ) e = 'Gemini এখন ব্যস্ত। একটু পরে আবার চেষ্টা করুন।';
		else if ( status === 404 ) e = 'মডেলটা পাওয়া যায়নি। অন্য মডেল বেছে নিন।';
		else e = 'Gemini থেকে ত্রুটি' + ( status ? ' (' + bnNum( status ) + ')' : '' ) + ( m ? ': ' + m : '' );
		var err = new Error( e ); err.ai = true; return err;
	}
	function netErr( e ) {
		if ( e && e.name === 'AbortError' ) { var a = new Error( 'থামানো হয়েছে।' ); a.ai = true; a.stopped = true; return a; }
		if ( e && e.ai ) return e;
		var n = new Error( 'Gemini-এর সাথে যোগাযোগ হলো না। ইন্টারনেট দেখে আবার চেষ্টা করুন।' ); n.ai = true; return n;
	}

	function modelScore( m ) {
		var n = ( m.name + ' ' + ( m.displayName || '' ) ).toLowerCase(), s = 0;
		if ( /hydrogen/.test( n ) ) s += 1e6;
		var v = n.match( /gemini[- ](\d+(?:\.\d+)?)/ );
		if ( v ) s += parseFloat( v[ 1 ] ) * 1000;
		if ( /pro/.test( n ) ) s += 300;
		else if ( /lite/.test( n ) ) s += 100;
		else if ( /flash/.test( n ) ) s += 200;
		if ( /preview|exp/.test( n ) ) s -= 50;
		if ( /latest/.test( n ) ) s -= 10;
		return s;
	}
	function listModels( key ) {
		return fetch( G + 'models?pageSize=1000', { headers: { 'x-goog-api-key': key } } ).then( function ( r ) {
			return r.json().catch( function () { return {}; } ).then( function ( j ) {
				if ( !r.ok ) throw gErr( r.status, j );
				return ( j.models || [] ).filter( function ( m ) {
					return ( m.supportedGenerationMethods || [] ).indexOf( 'generateContent' ) !== -1 &&
						/gemini/i.test( m.name ) &&
						!/embed|tts|image|audio|live|robotics|computer-use|aqa|native|veo|imagen/i.test( m.name );
				} ).map( function ( m ) {
					return {
						id: m.name.replace( /^models\//, '' ),
						label: m.displayName || m.name.replace( /^models\//, '' ),
						out: m.outputTokenLimit || 8192,
						score: modelScore( m )
					};
				} ).sort( function ( a, b ) { return b.score - a.score; } );
			} );
		}, function ( e ) { throw netErr( e ); } );
	}
	function body( sys, contents, maxTok ) {
		return JSON.stringify( {
			systemInstruction: { parts: [ { text: sys } ] },
			contents: contents,
			generationConfig: { maxOutputTokens: maxTok }
		} );
	}
	function partsText( c ) {
		return ( ( c && c.content && c.content.parts ) || [] ).filter( function ( p ) { return p.text && !p.thought; } )
			.map( function ( p ) { return p.text; } ).join( '' );
	}
	function generate( key, model, sys, contents, maxTok ) {
		return fetch( G + 'models/' + encodeURIComponent( model ) + ':generateContent', {
			method: 'POST', headers: { 'x-goog-api-key': key, 'Content-Type': 'application/json' },
			body: body( sys, contents, maxTok )
		} ).then( function ( r ) {
			return r.json().catch( function () { return {}; } ).then( function ( j ) {
				if ( !r.ok ) throw gErr( r.status, j );
				var c = j.candidates && j.candidates[ 0 ];
				return { text: partsText( c ), finish: ( c && c.finishReason ) || '', block: j.promptFeedback && j.promptFeedback.blockReason };
			} );
		}, function ( e ) { throw netErr( e ); } );
	}
	// ধাপে ধাপে লেখা আনা (SSE), যাতে কত এলো দেখানো যায়
	async function streamGen( key, model, sys, contents, maxTok, onText, signal ) {
		var r;
		try {
			r = await fetch( G + 'models/' + encodeURIComponent( model ) + ':streamGenerateContent?alt=sse', {
				method: 'POST', headers: { 'x-goog-api-key': key, 'Content-Type': 'application/json' },
				body: body( sys, contents, maxTok ), signal: signal
			} );
		} catch ( e ) { throw netErr( e ); }
		if ( !r.ok ) { var j = await r.json().catch( function () { return {}; } ); throw gErr( r.status, j ); }
		var out = { text: '', finish: '', block: '' };
		function handle( ev ) {
			var data = ev.split( /\r?\n/ ).filter( function ( l ) { return l.indexOf( 'data:' ) === 0; } )
				.map( function ( l ) { return l.slice( 5 ).trim(); } ).join( '' );
			if ( !data ) return;
			var o; try { o = JSON.parse( data ); } catch ( e ) { return; }
			if ( o.error ) throw gErr( o.error.code, o );
			if ( o.promptFeedback && o.promptFeedback.blockReason ) out.block = o.promptFeedback.blockReason;
			var c = o.candidates && o.candidates[ 0 ];
			if ( c ) { out.text += partsText( c ); if ( c.finishReason ) out.finish = c.finishReason; }
		}
		if ( !r.body || !r.body.getReader ) { // পুরোনো ব্রাউজার: একবারে
			var all = await r.text();
			all.split( /\r?\n\r?\n/ ).forEach( handle );
			onText( out.text.length, out.text );
			return out;
		}
		var reader = r.body.getReader(), dec = new TextDecoder(), buf = '';
		try {
			for ( ;; ) {
				var x = await reader.read();
				if ( x.done ) break;
				buf += dec.decode( x.value, { stream: true } );
				var evs = buf.split( /\r?\n\r?\n/ );
				buf = evs.pop();
				evs.forEach( handle );
				onText( out.text.length, out.text );
			}
		} catch ( e ) { throw netErr( e ); }
		if ( buf.trim() ) handle( buf );
		return out;
	}

	/* ---------- উইকিটেক্সট বিশ্লেষণ ---------- */
	// শীর্ষ স্তরের {{...}} পরিসর (ভিতরে ভিতরে টেমপ্লেট থাকলেও)
	function templateRanges( wt ) {
		var res = [], depth = 0, start = -1;
		for ( var i = 0; i < wt.length - 1; i++ ) {
			if ( wt[ i ] === '{' && wt[ i + 1 ] === '{' ) { if ( depth === 0 ) start = i; depth++; i++; }
			else if ( wt[ i ] === '}' && wt[ i + 1 ] === '}' && depth > 0 ) { depth--; i++; if ( depth === 0 ) res.push( [ start, i + 1 ] ); }
		}
		return res;
	}
	// [[ফাইল:...]] পুরোটা (ক্যাপশনের ভিতরের লিংকসহ)
	function fileLinkRanges( wt ) {
		var res = [], re = /\[\[\s*:?\s*(?:file|image|ফাইল|চিত্র)\s*:/gi, m;
		while ( ( m = re.exec( wt ) ) ) {
			var depth = 0, i = m.index;
			for ( ; i < wt.length - 1; i++ ) {
				if ( wt[ i ] === '[' && wt[ i + 1 ] === '[' ) { depth++; i++; }
				else if ( wt[ i ] === ']' && wt[ i + 1 ] === ']' ) { depth--; i++; if ( depth === 0 ) break; }
			}
			res.push( [ m.index, i + 1 ] );
			re.lastIndex = i + 1;
		}
		return res;
	}
	function addRe( res, wt, re, grp ) {
		var m;
		re.lastIndex = 0;
		while ( ( m = re.exec( wt ) ) ) {
			if ( grp ) {
				var off = m.index + m[ 0 ].indexOf( m[ grp ] );
				res.push( [ off, off + m[ grp ].length ] );
			} else res.push( [ m.index, m.index + m[ 0 ].length ] );
			if ( m[ 0 ].length === 0 ) re.lastIndex++;
		}
	}
	// গদ্য নয় এমন অংশ: মন্তব্য, রেফ, টেমপ্লেট, ট্যাগ, ফাইল, লিংকের লক্ষ্য, ঠিকানা, সারণির গুণ
	function protectedRanges( wt ) {
		var res = [];
		addRe( res, wt, /<!--[\s\S]*?(?:-->|$)/g );
		addRe( res, wt, /<ref\b[^>]*\/>|<ref\b[^>]*>[\s\S]*?<\/ref\s*>/gi );
		addRe( res, wt, /<(math|code|syntaxhighlight|source|score|chem|ce|timeline|gallery|imagemap|mapframe|maplink|pre|nowiki|graph|templatedata|references)\b[\s\S]*?<\/\1\s*>/gi );
		addRe( res, wt, /<[^<>\n]+>/g );
		res = res.concat( templateRanges( wt ), fileLinkRanges( wt ) );
		addRe( res, wt, /\[\[\s*(?:category|বিষয়শ্রেণী)\s*:[^\]]*\]\]/gi );
		addRe( res, wt, /\[\[([^\[\]|]*)\|/g, 1 );
		addRe( res, wt, /\[\[([^\[\]|]*)\]\]/g, 1 );
		addRe( res, wt, /(?:https?:)?\/\/[^\s\]|<>"{}]+/gi );
		addRe( res, wt, /&#?\w+;/g );
		addRe( res, wt, /^[ \t]*(?:\{\||\|-).*$/gm );
		addRe( res, wt, /\b(?:colspan|rowspan|width|height|align|valign|style|class|scope|id|bgcolor|border|cellpadding|cellspacing)\s*=\s*(?:"[^"\n]*"|'[^'\n]*'|[^\s|]*)/gi );
		addRe( res, wt, /__[A-Z]+__/g );
		res.sort( function ( a, b ) { return a[ 0 ] - b[ 0 ]; } );
		var merged = [];
		res.forEach( function ( r ) {
			var last = merged[ merged.length - 1 ];
			if ( last && r[ 0 ] <= last[ 1 ] ) last[ 1 ] = Math.max( last[ 1 ], r[ 1 ] );
			else merged.push( [ r[ 0 ], r[ 1 ] ] );
		} );
		return merged;
	}
	// শুধু গদ্যের অংশে fn চালানো
	function mapProse( wt, fn ) {
		var out = '', pos = 0;
		protectedRanges( wt ).forEach( function ( r ) {
			out += fn( wt.slice( pos, r[ 0 ] ) ) + wt.slice( r[ 0 ], r[ 1 ] );
			pos = r[ 1 ];
		} );
		return out + fn( wt.slice( pos ) );
	}

	// কালো তালিকার লিংক ঠিক করা (সম্পাদনা বাক্সে বসানোর আগে)
	var ARCH = /archive\.(?:today|is|ph|fo|li|md|vn)\//i;
	function fixLinks( text ) {
		var yt = 0, gg = 0, ar = 0;
		// youtu.be/ID?t=.. → www.youtube.com/watch?v=ID&t=..
		text = text.replace( /(?:https?:)?\/\/(?:www\.)?youtu\.be\/([\w-]{6,})(?:\?([^\s|\]}<>"]*))?/gi, function ( all, id, q ) {
			yt++;
			var keep = ( q || '' ).split( '&' ).filter( function ( x ) { return /^(t|start|list|index)=/i.test( x ); } );
			return 'https://www.youtube.com/watch?v=' + id + ( keep.length ? '&' + keep.join( '&' ) : '' );
		} );
		// google.com/url?...url=/q= → আসল ঠিকানা
		text = text.replace( /(?:https?:)?\/\/(?:www\.)?google\.[a-z.]+\/url\?[^\s|\]}<>"]*/gi, function ( all ) {
			var m = all.match( /[?&](?:url|q)=([^&]+)/i ), u = '';
			try { u = m ? decodeURIComponent( m[ 1 ] ) : ''; } catch ( e ) {}
			if ( !/^https?:\/\//i.test( u ) ) return all;
			gg++;
			return u.replace( /[\s|\]}<>"]/g, function ( c ) { return encodeURIComponent( c ); } );
		} );
		// archive.today ও তার আয়না: উদ্ধৃতি থেকে আর্কাইভের ঠিকানা, তারিখ, অবস্থা সরানো
		var tr = templateRanges( text ).reverse();
		tr.forEach( function ( r ) {
			var t = text.slice( r[ 0 ], r[ 1 ] );
			if ( !ARCH.test( t ) ) return;
			var pre = /\|\s*(?:archive-?url|আর্কাইভের-ইউআরএল)\s*=\s*[^|}]*/i;
			var m = t.match( pre );
			if ( !m || !ARCH.test( m[ 0 ] ) ) return;
			var n = t.replace( /\|\s*(?:archive-?url|আর্কাইভের-ইউআরএল|archive-?date|আর্কাইভের-তারিখ|url-?status|ইউআরএল-অবস্থা|dead-?url)\s*=\s*[^|}]*/gi, '' );
			text = text.slice( 0, r[ 0 ] ) + n + text.slice( r[ 1 ] );
			ar++;
		} );
		var notes = [];
		if ( yt ) notes.push( 'youtu.be-র ' + fmt( yt ) + 'টি ছোট লিংক পুরো ইউটিউব ঠিকানায় বদলানো হয়েছে।' );
		if ( gg ) notes.push( 'গুগলের ঘুরপথের ' + fmt( gg ) + 'টি লিংক আসল ঠিকানায় বদলানো হয়েছে।' );
		if ( ar ) notes.push( 'archive.today-র আর্কাইভ ' + fmt( ar ) + 'টি উদ্ধৃতি থেকে সরানো হয়েছে।' );
		return { text: text, notes: notes };
	}

	// উইকির ছাঁকনি (অনির্ভরযোগ্য উৎস) ও কালো তালিকার ঠিকানা কোডেই সরানো, মডেলের ওপর ভরসা না করে
	var BAD_HOST = '(?:[\\w-]+\\.)*(?:wordpress\\.com|blogspot\\.[a-z]{2,3}(?:\\.[a-z]{2})?|goo\\.gl|t\\.co|bit\\.ly|tinyurl\\.com|ow\\.ly|is\\.gd|buff\\.ly|youtu\\.be|archive\\.(?:today|is|ph|fo|li|md|vn))(?![\\w.-]*\\w)';
	var BAD_IN = new RegExp( '(?:https?:)?//' + BAD_HOST, 'i' );
	var URL_PARAM = /^(?:url|ইউআরএল|chapter-?url|অধ্যায়-ইউআরএল|website|ওয়েবসাইট)$/i;
	var AFTER_URL = /\|\s*(?:access-?date|সংগ্রহের-তারিখ|url-?status|ইউআরএল-অবস্থা|dead-?url|archive-?url|আর্কাইভের-ইউআরএল|archive-?date|আর্কাইভের-তারিখ|url-access|ইউআরএল-প্রবেশাধিকার)\s*=[^|{}]*/gi;
	// বাংলা উইকির নিজের দুই তালিকা থেকে বাকি নিষিদ্ধ সাইট (দিনে একবার আনা): ছাঁকনি ১৬-এর অনির্ভরযোগ্য উৎস আর স্প্যাম কালোতালিকা
	var extraHosts = [];
	var LIST16 = 'উইকিপিডিয়া:অনির্ভরযোগ্য উৎসসমূহের তালিকা/ছাঁকুনি ১৬', LISTBL = 'MediaWiki:BlockedExternalDomains.json';
	function loadBadHosts() {
		var c = load( 'aiAnubad_bad', null );
		if ( c && c.list && Date.now() - c.t < 864e5 ) { extraHosts = c.list; return Promise.resolve( extraHosts ); }
		apis();
		return Promise.resolve( api.get( { action: 'query', prop: 'revisions', rvprop: 'content', rvslots: 'main', titles: LIST16 + '|' + LISTBL, formatversion: 2 } ) )
			.then( function ( d ) {
				var list = [];
				( d.query.pages || [] ).forEach( function ( p ) {
					var txt = p.revisions && p.revisions[ 0 ] && p.revisions[ 0 ].slots.main.content || '';
					if ( p.title === LISTBL || /\.json$/.test( p.title ) ) {
						try { JSON.parse( txt ).forEach( function ( x ) { if ( x && x.domain ) list.push( String( x.domain ).toLowerCase().trim() ); } ); } catch ( e ) {}
					} else {
						var re = /^\*\s*(?:\*?\.)?([a-z0-9][a-z0-9.-]*\.[a-z]{2,})\s*$/gim, m;
						while ( ( m = re.exec( txt ) ) ) list.push( m[ 1 ].toLowerCase() );
					}
				} );
				if ( list.length ) { extraHosts = list; save( 'aiAnubad_bad', { t: Date.now(), list: list } ); }
				return extraHosts;
			}, function () { return extraHosts; } );
	}
	// লেখার ভিতরের সব ঠিকানার হোস্ট (আর্কাইভের ভিতরের ঠিকানাসহ)
	function hasBad( s ) {
		s = String( s || '' );
		if ( BAD_IN.test( s ) ) return true;
		if ( !extraHosts.length ) return false;
		var re = /\/\/([a-z0-9.-]+\.[a-z]{2,})/gi, m;
		while ( ( m = re.exec( s ) ) ) {
			var h = m[ 1 ].toLowerCase().replace( /^www\./, '' );
			for ( var i = 0; i < extraHosts.length; i++ ) {
				var d = extraHosts[ i ];
				if ( h === d || h.slice( -d.length - 1 ) === '.' + d ) return true;
			}
		}
		return false;
	}
	function stripBadLinks( text ) {
		var gone = [];
		function note( u ) { u = u.trim(); if ( gone.indexOf( u ) === -1 ) gone.push( u ); }
		// {{URL|...}}, {{দাপ্তরিক ওয়েবসাইট|...}} পুরোটা
		text = text.replace( /\{\{\s*(?:URL|ইউআরএল|Official website|দাপ্তরিক ওয়েবসাইট|অফিসিয়াল ওয়েবসাইট)\s*\|[^{}]*\}\}/gi, function ( all ) {
			var inner = all.replace( /^\{\{[^|]*\|/, '' );
			if ( !hasBad( all ) && !hasBad( '//' + inner.trim() ) && !new RegExp( '^\\s*' + BAD_HOST, 'i' ).test( inner ) ) return all;
			note( inner.replace( /\}\}$/, '' ).split( '|' )[ 0 ] );
			return '';
		} );
		// টেমপ্লেটের প্যারামিটার (উদ্ধৃতি, তথ্যছক)
		templateRanges( text ).reverse().forEach( function ( r ) {
			var t = text.slice( r[ 0 ], r[ 1 ] );
			if ( !hasBad( t ) ) return;
			var urlGone = false, archGone = false;
			var n = t.replace( /\|\s*([^=|{}\[\]\n]+?)\s*=([^|{}]*)/g, function ( all, name, val ) {
				if ( !hasBad( val ) ) return all;
				note( ( val.match( /(?:https?:)?\/\/[^\s\]|]+/ ) || [ val ] )[ 0 ] );
				if ( URL_PARAM.test( name.trim() ) ) urlGone = true;
				if ( /^(?:archive-?url|আর্কাইভের-ইউআরএল)$/i.test( name.trim() ) ) archGone = true;
				return /\n\s*$/.test( val ) ? '\n' : '';
			} );
			if ( urlGone && !/\|\s*(?:url|ইউআরএল)\s*=/i.test( n ) ) n = n.replace( AFTER_URL, '' );
			else if ( archGone ) n = n.replace( /\|\s*(?:archive-?date|আর্কাইভের-তারিখ|url-?status|ইউআরএল-অবস্থা|dead-?url)\s*=[^|{}]*/gi, '' );
			text = text.slice( 0, r[ 0 ] ) + n + text.slice( r[ 1 ] );
		} );
		// [ঠিকানা লেখা] → লেখা
		text = text.replace( /\[\s*((?:https?:)?\/\/[^\s\]]+)(?:\s+([^\]\n]*))?\]/gi, function ( all, u, label ) {
			if ( !hasBad( u ) ) return all;
			note( u ); return label || '';
		} );
		// খালি ঠিকানা
		text = text.replace( /(?:https?:)?\/\/[^\s|\]}<>"]+/gi, function ( u ) {
			if ( !hasBad( u ) ) return u;
			note( u ); return '';
		} );
		// ফাঁকা হয়ে যাওয়া নামহীন রেফ
		text = text.replace( /<ref>\s*<\/ref>/gi, '' );
		return { text: text, gone: gone };
	}

	var PRON = { 'তাঁর': 'তার', 'তাঁকে': 'তাকে', 'তাঁরা': 'তারা', 'তাঁদের': 'তাদের', 'তাঁদেরকে': 'তাদেরকে', 'তাঁরই': 'তারই',
		'যাঁর': 'যার', 'যাঁরা': 'যারা', 'যাঁদের': 'যাদের', 'যাঁকে': 'যাকে', 'এঁরা': 'এরা', 'ওঁরা': 'ওরা', 'এঁদের': 'এদের', 'ওঁদের': 'ওদের' };
	var PRON_RE = new RegExp( '(^|[^\\u0980-\\u09FF])(' + Object.keys( PRON ).join( '|' ) + ')(?![\\u0980-\\u09FF])', 'g' );

	// মডেলের উত্তর পরিষ্কার + গদ্যে বাংলা অঙ্ক ও চন্দ্রবিন্দু ঠিক করা
	function tidy( raw ) {
		var notes = [];
		var t = String( raw || '' ).replace( /\r\n?/g, '\n' );
		var lines = t.split( '\n' ), fl = [];
		lines.forEach( function ( l, i ) { if ( /^[ \t]*```[\w-]*[ \t]*$/.test( l ) ) fl.push( i ); } );
		if ( fl.length ) {
			// প্রথম ``` এর আগে আর শেষ ``` এর পরে মডেলের নিজের কথা থাকলে বাদ
			var head = lines.slice( 0, fl[ 0 ] ).join( '\n' ).trim();
			var tail = fl.length > 1 ? lines.slice( fl[ fl.length - 1 ] + 1 ).join( '\n' ).trim() : '';
			var plain = function ( x ) { return x.length < 400 && !/[\[\]{}<>=]|''/.test( x ); };
			var from = head && plain( head ) ? fl[ 0 ] + 1 : 0;
			var to = tail && plain( tail ) ? fl[ fl.length - 1 ] : lines.length;
			if ( from || to < lines.length ) notes.push( 'অনুবাদের আগে-পরে মডেলের নিজের কথা বাদ দেওয়া হয়েছে।' );
			t = lines.slice( from, to ).filter( function ( l, i ) { return fl.indexOf( i + from ) === -1; } ).join( '\n' );
		}
		t = t.replace( /\n{3,}/g, '\n\n' ).trim() + '\n';
		var fx = fixLinks( t ); t = fx.text; notes = notes.concat( fx.notes );
		var sb = stripBadLinks( t ); t = sb.text;
		if ( sb.gone.length ) notes.push( { text: 'উইকির ছাঁকনিতে আটকায় এমন ' + fmt( sb.gone.length ) + 'টি ঠিকানা (ওয়ার্ডপ্রেস, ব্লগস্পট, ছোট লিংক ইত্যাদি) সরানো হয়েছে, বাকি উদ্ধৃতি রাখা হয়েছে', list: sb.gone } );
		var digits = 0, pron = 0;
		t = mapProse( t, function ( s ) {
			s = s.replace( /[0-9]/g, function ( c ) { digits++; return '০১২৩৪৫৬৭৮৯'[ c ]; } );
			return s.replace( PRON_RE, function ( all, pre, w ) { pron++; return pre + PRON[ w ]; } );
		} );
		if ( digits ) notes.push( 'গদ্যের ' + fmt( digits ) + 'টি ইংরেজি অঙ্ক বাংলা করা হয়েছে (তথ্যসূত্র, টেমপ্লেট, ঠিকানায় হাত দেওয়া হয়নি)।' );
		if ( pron ) notes.push( 'সর্বনামের ' + fmt( pron ) + 'টি চন্দ্রবিন্দু সরানো হয়েছে।' );
		return { text: t, notes: notes };
	}

	// মূল উইকিটেক্সট থেকে লিংক, বিষয়শ্রেণী, টেমপ্লেটের নাম
	var MAGIC = /^(#|subst:|safesubst:|msgnw:|raw:|DEFAULTSORT|DISPLAYTITLE|PAGENAME|FULLPAGENAME|NAMESPACE|CURRENT|LOCAL|FORMATNUM|PLURAL|GRAMMAR|GENDER|LC:|UC:|LCFIRST|UCFIRST|NUMBEROF|SITENAME|SERVER|int:|urlencode|anchorencode|fullurl|localurl|filepath|ns:|!$|=$)/i;
	function extractNames( wt, lang ) {
		var src = wt.replace( /<!--[\s\S]*?-->/g, '' ).replace( /<nowiki>[\s\S]*?<\/nowiki>/gi, '' );
		var out = { links: [], cats: [], tpls: [], files: [] }, seen = {};
		function push( kind, t ) { var k = kind + '|' + t; if ( t && !seen[ k ] ) { seen[ k ] = 1; out[ kind ].push( t ); } }
		var catRe = lang === 'bn' ? /^(?:category|বিষয়শ্রেণী)$/i : /^category$/i;
		var fileRe = /^(?:file|image|ফাইল|চিত্র)$/i;
		var re = /\[\[\s*(:?)([^\[\]|#\n]*)/g, m;
		while ( ( m = re.exec( src ) ) ) {
			var t = clean( m[ 2 ] ), i = t.indexOf( ':' );
			if ( !t ) continue;
			if ( i > 0 ) {
				var ns = t.slice( 0, i ).trim(), rest = clean( t.slice( i + 1 ) );
				if ( catRe.test( ns ) ) { if ( !m[ 1 ] ) push( 'cats', ucfirst( rest ) ); continue; }
				if ( fileRe.test( ns ) ) { push( 'files', ucfirst( rest ) ); continue; }
				continue; // অন্য নামস্থান, আন্তঃউইকি
			}
			push( 'links', ucfirst( t ) );
		}
		var tr = /\{\{\s*([^{}|\n<]+?)\s*(?=\||\}\}|\n)/g;
		while ( ( m = tr.exec( src ) ) ) {
			var n = clean( m[ 1 ] );
			if ( !n || MAGIC.test( n ) ) continue;
			n = n.replace( /^(?:template|টেমপ্লেট)\s*:\s*/i, '' );
			if ( n.indexOf( ':' ) !== -1 || /^[A-Z_]+$/.test( n ) ) continue;
			push( 'tpls', ucfirst( n ) );
		}
		// তথ্যছকের ছবি (image = X.jpg)
		var ir = /=\s*([^|=\n{}\[\]<>]+?\.(?:jpe?g|png|svg|gif|tiff?|webp))\s*(?=\||\n|\}\})/gi;
		while ( ( m = ir.exec( src ) ) ) push( 'files', ucfirst( clean( m[ 1 ].replace( /^(?:file|image|ফাইল|চিত্র)\s*:/i, '' ) ) ) );
		return out;
	}
	function countRefs( wt ) { return ( wt.replace( /<!--[\s\S]*?-->/g, '' ).match( /<ref[\s>\/]/gi ) || [] ).length; }
	function headings( wt ) { return ( wt.match( /^(={2,6})[^=\n].*?\1\s*$/gm ) || [] ).length; }
	function urls( wt ) {
		var s = {}, list = wt.match( /https?:\/\/[^\s|\]}<>"]+/gi ) || [];
		list.forEach( function ( u ) { s[ u.replace( /[.,;:)]+$/, '' ) ] = 1; } );
		return Object.keys( s );
	}
	function refNames( wt ) {
		var s = {}, re = /<ref\b[^>]*\bname\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>\/]+))/gi, m;
		while ( ( m = re.exec( wt ) ) ) s[ ( m[ 1 ] || m[ 2 ] || m[ 3 ] || '' ).trim() ] = 1;
		return Object.keys( s );
	}
	var BLOCKED = /(?:archive\.(?:today|is|ph|fo|li|md|vn)|goo\.gl|\bt\.co\/|bit\.ly|youtu\.be|google\.[a-z.]+\/url\?|wordpress\.com|blogspot\.)/i;

	/* ---------- উইকির API ---------- */
	var api, enApi, wdApi;
	// ব্রাউজার থেকে উইকির API (origin=* দিয়ে, লগইন ছাড়া পড়া)
	function WikiApi( base ) { this.base = base; }
	WikiApi.prototype.get = function ( p ) {
		var q = new URLSearchParams( Object.assign( { format: 'json', origin: '*' }, p ) );
		return fetch( this.base + '?' + q.toString() ).then( function ( r ) {
			if ( !r.ok ) throw new Error( 'উইকির সাথে যোগাযোগ হলো না (' + bnNum( r.status ) + ')।' );
			return r.json();
		} );
	};
	function apis() {
		api = api || new WikiApi( 'https://bn.wikipedia.org/w/api.php' );
		enApi = enApi || new WikiApi( 'https://en.wikipedia.org/w/api.php' );
	}
	// ইংরেজি নিবন্ধের তথ্য: আসল নাম, বাংলা আন্তঃউইকি, সংক্ষিপ্ত বিবরণ
	function enInfo( title ) {
		apis();
		return enApi.get( {
			action: 'query', titles: title, redirects: 1, prop: 'langlinks|pageprops|info',
			lllang: 'bn', ppprop: 'wikibase-shortdesc|wikibase_item|disambiguation', formatversion: 2
		} ).then( function ( d ) {
			var p = d.query && d.query.pages && d.query.pages[ 0 ];
			if ( !p || p.missing || p.invalid ) return null;
			return {
				title: p.title, ns: p.ns,
				bn: p.langlinks && p.langlinks[ 0 ] && p.langlinks[ 0 ].title,
				desc: p.pageprops && p.pageprops[ 'wikibase-shortdesc' ],
				disamb: !!( p.pageprops && p.pageprops.disambiguation !== undefined )
			};
		} );
	}
	function enWikitext( title ) {
		apis();
		return enApi.get( {
			action: 'query', titles: title, redirects: 1, prop: 'revisions', rvprop: 'content|ids',
			rvslots: 'main', formatversion: 2
		} ).then( function ( d ) {
			var p = d.query.pages[ 0 ], r = p.revisions && p.revisions[ 0 ];
			if ( !r ) throw new Error( 'ইংরেজি নিবন্ধটা পাওয়া যায়নি।' );
			return { title: p.title, revid: r.revid, text: r.slots.main.content };
		} );
	}
	// ইংরেজি নাম → বাংলা নাম (পুনর্নির্দেশ মেনে, আন্তঃউইকি দিয়ে)
	function bnTitles( titles ) {
		apis();
		var map = {};
		return Promise.all( chunks( titles, 50 ).map( function ( part ) {
			return enApi.get( {
				action: 'query', titles: part.join( '|' ), redirects: 1, prop: 'langlinks',
				lllang: 'bn', lllimit: 'max', formatversion: 2
			} ).then( function ( d ) {
				var q = d.query || {}, to = {}, bn = {};
				( q.normalized || [] ).forEach( function ( n ) { to[ n.from ] = n.to; } );
				var redir = {};
				( q.redirects || [] ).forEach( function ( n ) { redir[ n.from ] = n.to; } );
				( q.pages || [] ).forEach( function ( p ) { if ( p.langlinks && p.langlinks[ 0 ] ) bn[ p.title ] = p.langlinks[ 0 ].title; } );
				part.forEach( function ( t ) {
					var x = to[ t ] || t; x = redir[ x ] || x;
					if ( bn[ x ] ) map[ t ] = bn[ x ];
				} );
			}, function () {} );
		} ) ).then( function () { return map; } );
	}
	// বাংলা উইকিতে কোন পাতাগুলো নেই
	function missingOnBn( titles, files ) {
		apis();
		var miss = [];
		return Promise.all( chunks( titles, 50 ).map( function ( part ) {
			var q = { action: 'query', titles: part.join( '|' ), redirects: 1, formatversion: 2 };
			if ( files ) { q.prop = 'imageinfo'; q.iiprop = ''; }
			return api.get( q ).then( function ( d ) {
				var qq = d.query || {}, to = {}, redir = {};
				( qq.normalized || [] ).forEach( function ( n ) { to[ n.from ] = n.to; } );
				( qq.redirects || [] ).forEach( function ( n ) { redir[ n.from ] = n.to; } );
				var gone = {};
				( qq.pages || [] ).forEach( function ( p ) {
					if ( p.invalid ) return;
					if ( p.missing && !( files && p.known ) ) gone[ p.title ] = 1;
				} );
				part.forEach( function ( t ) { var x = to[ t ] || t; x = redir[ x ] || x; if ( gone[ x ] ) miss.push( t ); } );
			}, function () {} );
		} ) ).then( function () { return miss; } );
	}
	function bnExists( title ) {
		apis();
		return api.get( { action: 'query', titles: title, formatversion: 2 } ).then( function ( d ) {
			var p = d.query.pages[ 0 ];
			return p && !p.missing && !p.invalid ? p.title : ( p && p.invalid ? 'invalid' : null );
		} );
	}

	/* ---------- অনুবাদ ---------- */
	var TITLE_SYS = 'You translate the title of an English Wikipedia article into the title the same article would have on Bengali Wikipedia. ' +
		'Transliterate names of people, places, works and organisations into Bengali script (never translate their meaning), use an established Bengali name where one exists, ' +
		'translate ordinary words, and translate the disambiguation word in brackets, for example "Monopoly (game)" → "মোনোপলি (খেলা)", "(film)" → "(চলচ্চিত্র)". ' +
		'Write numbers in Bengali digits. Output only the Bengali title on one line, with no quotes and nothing else.';
	function translateTitle( key, model, en, desc ) {
		var msg = 'English title: ' + en + ( desc ? '\nShort description: ' + desc : '' );
		return generate( key, model, TITLE_SYS, [ { role: 'user', parts: [ { text: msg } ] } ], 2048 ).then( function ( r ) {
			var t = ( r.text || '' ).replace( /```/g, '' ).split( '\n' ).map( function ( l ) { return l.trim(); } ).filter( Boolean )[ 0 ] || '';
			t = t.replace( /^(?:bengali title|title|শিরোনাম)\s*:\s*/i, '' ).replace( /^["'“”‘’«»]+|["'“”‘’«»]+$/g, '' ).replace( /[\[\]{}|#<>]/g, '' ).trim();
			return t;
		} );
	}

	var CONT = 'Your previous answer stopped at the length limit. Continue the Bengali wikitext from exactly where it stopped, ' +
		'character by character. Do not repeat anything already written, do not restart, and write nothing before or after the continuation.';

	async function translateArticle( o ) {
		// o: key, model, out, en, bn, status(text), progress(n), signal
		o.step( 1, 'ইংরেজি লেখা আনা হচ্ছে' );
		var src = await enWikitext( o.en );
		var names = extractNames( src.text, 'en' );
		o.status( 'বাংলা উইকিতে থাকা লিংক, টেমপ্লেট আর বিষয়শ্রেণীর নাম মেলানো হচ্ছে…' );
		o.expect( src.text.length );
		var links = names.links.slice( 0, 500 ), cats = names.cats.slice( 0, 80 ), tpls = names.tpls.slice( 0, 150 );
		var map = await bnTitles( links.concat( cats.map( function ( c ) { return 'Category:' + c; } ), tpls.map( function ( t ) { return 'Template:' + t; } ) ) );
		var L = [], C = [], T = [];
		links.forEach( function ( t ) { if ( map[ t ] ) L.push( t + ' → ' + map[ t ] ); } );
		cats.forEach( function ( t ) { var b = map[ 'Category:' + t ]; if ( b ) C.push( 'Category:' + t + ' → ' + b ); } );
		tpls.forEach( function ( t ) { var b = map[ 'Template:' + t ]; if ( b ) T.push( t + ' → ' + b.replace( /^টেমপ্লেট:/, '' ) ); } );
		var head = 'Bengali title of this article: ' + o.bn + '\n' +
			'English source: [[en:' + src.title + ']] (revision ' + src.revid + ')\n\n' +
			'Existing Bengali Wikipedia titles (English → Bengali), checked on bn.wikipedia.org:\n' +
			'Article links:\n' + ( L.join( '\n' ) || '(none)' ) + '\n' +
			'Categories:\n' + ( C.join( '\n' ) || '(none)' ) + '\n' +
			'Templates (name only, without the টেমপ্লেট: prefix):\n' + ( T.join( '\n' ) || '(none)' ) + '\n\n' +
			'Translate this English Wikipedia wikitext:\n\n';
		var contents = [ { role: 'user', parts: [ { text: head + src.text } ] } ];
		var all = '', finish = '', rounds = 0;
		for ( ; rounds < 6; rounds++ ) {
			o.step( 2, 'Gemini অনুবাদ করছে' );
			if ( rounds ) o.status( 'লেখা লম্বা, বাকিটা আনা হচ্ছে (ধাপ ' + bnNum( rounds + 1 ) + ')…' );
			var base = all.length;
			var res = await streamGen( o.key, o.model, RULES, contents, o.out, function ( n, t ) { o.progress( base + n, all + t ); }, o.signal );
			if ( res.block ) { var b = new Error( 'Gemini অনুরোধটা আটকে দিয়েছে (' + res.block + ')।' ); b.ai = true; throw b; }
			all += res.text;
			finish = res.finish;
			if ( finish !== 'MAX_TOKENS' || !res.text ) break;
			contents.push( { role: 'model', parts: [ { text: res.text } ] } );
			contents.push( { role: 'user', parts: [ { text: CONT } ] } );
		}
		return { src: src, raw: all, finish: finish, rounds: rounds + 1, mapped: L.length + C.length + T.length };
	}

	// অনুবাদের পরের যাচাই
	async function runChecks( srcText, bnText, finish ) {
		var items = []; // {ok, text, list}
		var h1 = headings( srcText ), h2 = headings( bnText );
		var r1 = countRefs( srcText ), r2 = countRefs( bnText );
		if ( finish && finish !== 'STOP' ) {
			items.push( { ok: false, text: finish === 'MAX_TOKENS' ?
				'লেখা পুরো আসেনি। মূলের ' + fmt( h1 ) + 'টি শিরোনামের ' + fmt( h2 ) + 'টি এসেছে। বাকিটা হাতে যোগ করতে হবে।' :
				'Gemini মাঝপথে থেমেছে (' + finish + ')। মূলের ' + fmt( h1 ) + 'টি শিরোনামের ' + fmt( h2 ) + 'টি এসেছে।' } );
		}
		items.push( { ok: h1 === h2, text: 'শিরোনাম: মূলে ' + fmt( h1 ) + 'টি, অনুবাদে ' + fmt( h2 ) + 'টি' } );
		items.push( { ok: r1 === r2, text: 'তথ্যসূত্র: মূলে ' + fmt( r1 ) + 'টি, অনুবাদে ' + fmt( r2 ) + 'টি' } );
		var nm2 = refNames( bnText ), lostNames = refNames( srcText ).filter( function ( n ) { return nm2.indexOf( n ) === -1; } );
		if ( lostNames.length ) items.push( { ok: false, text: 'নামসহ তথ্যসূত্রের ' + fmt( lostNames.length ) + 'টি নাম অনুবাদে নেই', list: lostNames } );
		var u2 = urls( bnText ), lostUrls = urls( srcText ).filter( function ( u ) { return !BLOCKED.test( u ) && !hasBad( u ) && u2.indexOf( u ) === -1; } );
		items.push( { ok: !lostUrls.length, text: lostUrls.length ? 'মূলের ' + fmt( lostUrls.length ) + 'টি ঠিকানা অনুবাদে নেই' : 'মূলের সব ঠিকানা আছে', list: lostUrls } );
		var bad = u2.filter( function ( u ) { return BLOCKED.test( u ) || hasBad( u ); } );
		if ( bad.length ) items.push( { ok: false, text: 'কালো তালিকার লিংক রয়ে গেছে (goo.gl, t.co, bit.ly, archive.today, wordpress.com, blogspot ইত্যাদি)। প্রকাশের আগে সরান বা আসল ঠিকানা বসান: ' + fmt( bad.length ) + 'টি', list: bad } );
		var md = bnText.match( /^#{1,6}\s|\*\*[^*\n]+\*\*|\]\(https?:|^----\s*$/m );
		if ( md ) items.push( { ok: false, text: 'মার্কডাউন চিহ্ন আছে (যেমন ' + md[ 0 ].trim().slice( 0, 20 ) + ')' } );
		if ( /^(?:here is|sure|certainly|অবশ্যই|নিচে|এখানে)/i.test( bnText.trim() ) || /as an ai|language model|knowledge cutoff/i.test( bnText ) ) {
			items.push( { ok: false, text: 'শুরুতে বা ভিতরে মডেলের নিজের কথা থাকতে পারে, দেখে নিন' } );
		}
		var prose = mapProse( bnText, function ( s ) { return s; } );
		var dash = 0, semi = 0;
		mapProse( bnText, function ( s ) { dash += ( s.match( /—/g ) || [] ).length; semi += ( s.match( /;/g ) || [] ).length; return s; } );
		if ( dash || semi ) items.push( { ok: false, text: 'গদ্যে ড্যাশ (—) ' + fmt( dash ) + 'টি, সেমিকোলন ' + fmt( semi ) + 'টি' } );
		if ( /\[(?:নাম|Name|\?)\]|\bTODO\b|\bINSERT\b|\bXX\b/.test( prose ) ) items.push( { ok: false, text: 'ফাঁকা জায়গার চিহ্ন আছে ([নাম], TODO ইত্যাদি)' } );

		var n = extractNames( bnText, 'bn' );
		var linkT = n.links.slice( 0, 500 );
		var catT = n.cats.map( function ( c ) { return 'বিষয়শ্রেণী:' + c; } );
		var tplT = n.tpls.map( function ( t ) { return 'টেমপ্লেট:' + t; } );
		var fileT = n.files.slice( 0, 100 ).map( function ( f ) { return 'File:' + f; } );
		var res = await Promise.all( [ missingOnBn( linkT ), missingOnBn( catT ), missingOnBn( tplT ), missingOnBn( fileT, true ) ] );
		items.push( { ok: !res[ 0 ].length, text: 'লাল লিংক: ' + fmt( res[ 0 ].length ) + 'টি (মোট ' + fmt( linkT.length ) + 'টি লিংকের মধ্যে)', list: res[ 0 ] } );
		items.push( { ok: !res[ 1 ].length, text: 'নেই এমন বিষয়শ্রেণী: ' + fmt( res[ 1 ].length ) + 'টি', list: res[ 1 ] } );
		items.push( { ok: !res[ 2 ].length, text: 'নেই এমন টেমপ্লেট: ' + fmt( res[ 2 ].length ) + 'টি', list: res[ 2 ] } );
		if ( fileT.length ) items.push( { ok: !res[ 3 ].length, text: 'বাংলায় দেখাবে না এমন ছবি: ' + fmt( res[ 3 ].length ) + 'টি', list: res[ 3 ] } );
		return items;
	}
	function checksHtml( items, notes ) {
		var h = '<ul>';
		( notes || [] ).forEach( function ( n ) {
			if ( typeof n === 'string' ) { h += '<li>✓ ' + esc( n ) + '</li>'; return; }
			h += '<li>✓ ' + esc( n.text ) + ( n.list && n.list.length ? '<details><summary>দেখাও</summary>' + n.list.map( esc ).join( '<br>' ) + '</details>' : '' ) + '</li>';
		} );
		items.forEach( function ( it ) {
			h += '<li' + ( it.ok ? '' : ' class="warn"' ) + '>' + ( it.ok ? '✓ ' : '⚠ ' ) + esc( it.text );
			if ( !it.ok && it.list && it.list.length ) {
				h += '<details><summary>দেখাও</summary>' + it.list.slice( 0, 200 ).map( esc ).join( '<br>' ) + '</details>';
			}
			h += '</li>';
		} );
		return h + '</ul>';
	}

	/* ---------- ওয়েবসাইটের পাতা ---------- */
	var BN = 'https://bn.wikipedia.org';
	function bnUrl( t ) { return BN + '/wiki/' + encodeURIComponent( String( t ).replace( / /g, '_' ) ); }
	function enUrl( t ) { return 'https://en.wikipedia.org/wiki/' + encodeURIComponent( String( t ).replace( / /g, '_' ) ); }
	function summaryFor( en ) { return '[[:en:' + en + '|' + en + ']] থেকে অনুবাদ করে তৈরি করা হয়েছে'; }
	function editUrl( bn, en ) {
		return BN + '/w/index.php?title=' + encodeURIComponent( bn.replace( / /g, '_' ) ) +
			'&action=edit&summary=' + encodeURIComponent( summaryFor( en ) ) + '&aianubad=site';
	}
	function secs( ms ) {
		var t = Math.floor( ms / 1000 ), m = Math.floor( t / 60 ), x = t % 60;
		return m ? bnNum( m ) + ' মিনিট ' + bnNum( x ) + ' সেকেন্ড' : bnNum( x ) + ' সেকেন্ড';
	}

	function startSite() {
		addCss();
		var root = document.getElementById( 'app' );
		root.className = 'aian';
		root.innerHTML =
			'<h1>এআই অনুবাদ</h1>' +
			'<p class="muted">ইংরেজি উইকিপিডিয়ার নিবন্ধ Gemini দিয়ে বাংলায় অনুবাদ করে বাংলা উইকিপিডিয়ার নতুন পাতার সম্পাদনা বাক্সে পাঠায়। প্রকাশ আপনি নিজে করবেন।</p>' +
			'<div id="aian-keyarea"></div>' +
			'<div id="aian-modelarea" style="display:none"><label>মডেল</label><select id="aian-model"></select></div>' +
			'<label>ইংরেজি নিবন্ধের নাম বা লিংক</label><input type="text" id="aian-en" placeholder="যেমন: Monopoly (game)">' +
			'<div id="aian-eninfo" class="muted"></div>' +
			'<button id="aian-go1">নাম অনুবাদ করো</button>' +
			'<div id="aian-bnarea" style="display:none">' +
			'<label>বাংলা নাম (দরকার হলে বদলান)</label><input type="text" id="aian-bn">' +
			'<div id="aian-bninfo" class="muted"></div>' +
			'<button id="aian-go2">অনুবাদ শুরু করো</button></div>' +
			'<div id="aian-msg" class="warn"></div>' +
			'<div id="aian-bar" style="display:none">' +
			'<div class="row"><b id="aian-step"></b><span id="aian-time" class="muted"></span></div>' +
			'<div class="track"><div class="fill ind" id="aian-fill"></div></div>' +
			'<div id="aian-st" class="muted"></div><div id="aian-btns"></div>' +
			'<div id="aian-hand" style="margin:6px 0"></div>' +
			'<details id="aian-det" style="display:none"><summary id="aian-sum">যাচাইয়ের ফল</summary><div id="aian-res"></div></details>' +
			'<details id="aian-prev" style="display:none"><summary>অনুবাদের লেখা দেখাও</summary><textarea id="aian-text" readonly rows="14"></textarea></details>' +
			'</div>' +
			'<p class="muted" style="margin-top:20px">' + VERSION + '</p>';
		var $ = function ( id ) { return document.getElementById( id ); };
		var key = load( K_KEY, '' ), models = [], info = null;
		var given = new URLSearchParams( location.search ).get( 'en' );
		if ( given ) $( 'aian-en' ).value = clean( given );

		function msg( t ) { $( 'aian-msg' ).textContent = t || ''; }
		function keyArea() {
			var a = $( 'aian-keyarea' );
			if ( key ) {
				a.innerHTML = '<p class="muted">Gemini চাবি এই ব্রাউজারে রাখা আছে। <a class="lnk" id="aian-chkey">চাবি বদলাও</a></p>';
				$( 'aian-chkey' ).onclick = function () { key = ''; localStorage.removeItem( K_KEY ); localStorage.removeItem( K_MODELS ); keyArea(); };
				loadModels();
			} else {
				$( 'aian-modelarea' ).style.display = 'none';
				a.innerHTML = '<label>Gemini API চাবি</label><input type="password" id="aian-key" autocomplete="off">' +
					'<button id="aian-savekey">রাখো</button>' +
					'<p class="muted">চাবিটা একবার দিলেই হবে। শুধু এই ব্রাউজারে থাকে, কোথাও পাঠানো হয় না (শুধু Gemini-এর কাছে যায়)। চাবি পাওয়া যায় Google AI Studio থেকে।</p>';
				$( 'aian-savekey' ).onclick = function () {
					var k = $( 'aian-key' ).value.trim(), btn = this;
					if ( !k ) return;
					msg( '' ); btn.disabled = true;
					listModels( k ).then( function ( list ) {
						if ( !list.length ) throw new Error( 'এই চাবিতে অনুবাদের মতো কোনো Gemini মডেল পাওয়া গেল না।' );
						key = k; save( K_KEY, k ); save( K_MODELS, { t: Date.now(), list: list } );
						keyArea();
					} ).catch( function ( e ) { btn.disabled = false; msg( e.message ); } );
				};
			}
		}
		function fillModels() {
			var sel = $( 'aian-model' ), chosen = load( K_MODEL, '' );
			if ( !models.some( function ( m ) { return m.id === chosen; } ) ) chosen = models[ 0 ].id;
			sel.innerHTML = models.map( function ( m ) {
				return '<option value="' + esc( m.id ) + '"' + ( m.id === chosen ? ' selected' : '' ) + '>' + esc( m.label ) + '</option>';
			} ).join( '' );
			sel.onchange = function () { save( K_MODEL, sel.value ); };
			save( K_MODEL, chosen );
			$( 'aian-modelarea' ).style.display = '';
		}
		function loadModels() {
			var c = load( K_MODELS, null );
			if ( c && c.list && c.list.length && Date.now() - c.t < 864e5 ) { models = c.list; fillModels(); return; }
			listModels( key ).then( function ( list ) {
				models = list; save( K_MODELS, { t: Date.now(), list: list } );
				if ( list.length ) fillModels();
			} ).catch( function ( e ) { msg( e.message ); } );
		}
		function modelOut() {
			var id = $( 'aian-model' ).value, m = models.filter( function ( x ) { return x.id === id; } )[ 0 ];
			return Math.min( ( m && m.out ) || 8192, 65536 );
		}

		var bnTimer = null;
		function checkBn() {
			var t = clean( $( 'aian-bn' ).value ), go = $( 'aian-go2' ), inf = $( 'aian-bninfo' );
			go.disabled = true;
			if ( !t ) { inf.textContent = ''; return; }
			inf.textContent = 'দেখা হচ্ছে…';
			bnExists( t ).then( function ( ex ) {
				if ( clean( $( 'aian-bn' ).value ) !== t ) return;
				if ( ex === 'invalid' ) { inf.innerHTML = '<span class="warn">এই নামে পাতা হতে পারে না।</span>'; return; }
				if ( ex ) {
					inf.innerHTML = '<span class="warn">এই নামে পাতা আগে থেকেই আছে: <a href="' + esc( bnUrl( ex ) ) + '" target="_blank" rel="noopener">' + esc( ex ) + '</a>। অন্য নাম দিন।</span>';
					return;
				}
				inf.textContent = 'এই নামে পাতা নেই, নতুন পাতা খুলবে।';
				go.disabled = false;
			}, function () { inf.textContent = 'যাচাই করা গেল না।'; go.disabled = false; } );
		}
		$( 'aian-bn' ).oninput = function () { clearTimeout( bnTimer ); bnTimer = setTimeout( checkBn, 500 ); };
		$( 'aian-en' ).oninput = function () { $( 'aian-bnarea' ).style.display = 'none'; $( 'aian-eninfo' ).textContent = ''; };
		$( 'aian-en' ).onkeydown = function ( e ) { if ( e.key === 'Enter' ) $( 'aian-go1' ).click(); };

		$( 'aian-go1' ).onclick = function () {
			msg( '' );
			var en = clean( $( 'aian-en' ).value ).replace( /^https?:\/\/en\.(?:m\.)?wikipedia\.org\/wiki\//i, '' ).replace( /[?#].*$/, '' );
			try { en = clean( decodeURIComponent( en ) ); } catch ( e ) {}
			if ( !en ) return;
			if ( !key ) { msg( 'আগে Gemini চাবি দিন।' ); return; }
			if ( !models.length ) { msg( 'মডেলের তালিকা এখনো আসেনি, একটু পরে চাপুন।' ); return; }
			var btn = this; btn.disabled = true;
			$( 'aian-eninfo' ).textContent = 'ইংরেজি নিবন্ধ খোঁজা হচ্ছে…';
			enInfo( en ).then( function ( i ) {
				if ( !i || i.ns !== 0 ) throw new Error( 'ইংরেজি উইকিপিডিয়ায় এই নামে নিবন্ধ নেই।' );
				info = i;
				var h = 'ইংরেজি নিবন্ধ: <a href="' + esc( enUrl( i.title ) ) + '" target="_blank" rel="noopener">' + esc( i.title ) + '</a>';
				if ( i.disamb ) h += '<br><span class="warn">এটা একটা দ্ব্যর্থতা নিরসন পাতা।</span>';
				if ( i.bn ) h += '<br><span class="warn">বাংলায় আগে থেকেই আছে: <a href="' + esc( bnUrl( i.bn ) ) + '" target="_blank" rel="noopener">' + esc( i.bn ) + '</a></span>';
				$( 'aian-eninfo' ).innerHTML = h;
				$( 'aian-bnarea' ).style.display = '';
				$( 'aian-bn' ).value = '';
				$( 'aian-bninfo' ).textContent = 'বাংলা নাম অনুবাদ হচ্ছে…';
				$( 'aian-go2' ).disabled = true;
				return translateTitle( key, $( 'aian-model' ).value, i.title, i.desc ).then( function ( t ) {
					$( 'aian-bn' ).value = t || '';
					checkBn();
				} );
			} ).catch( function ( e ) { msg( e.message || 'কিছু একটা ভুল হয়েছে।' ); $( 'aian-bninfo' ).textContent = ''; } )
				.then( function () { btn.disabled = false; } );
		};

		/* অনুবাদ ও অগ্রগতি */
		var ctrl = null, result = null, busy = false, t0 = 0, timer = null, expected = 0, bar = $( 'aian-bar' );
		function step( n, text ) { $( 'aian-step' ).textContent = ( n ? bnNum( n ) + '/৩ · ' : '' ) + text; }
		function st( t, warn ) { $( 'aian-st' ).innerHTML = warn ? '<span class="warn">' + esc( t ) + '</span>' : esc( t ); }
		function pct( p ) {
			var f = $( 'aian-fill' );
			if ( p === null ) { f.className = 'fill ind'; f.style.width = ''; return; }
			f.className = 'fill'; f.style.width = Math.max( 2, Math.min( 100, p ) ) + '%';
		}
		function startTimer() {
			t0 = Date.now(); stopTimer();
			timer = setInterval( function () { $( 'aian-time' ).textContent = '(' + secs( Date.now() - t0 ) + ')'; }, 1000 );
			$( 'aian-time' ).textContent = '(' + secs( 0 ) + ')';
		}
		function stopTimer() { if ( timer ) clearInterval( timer ); timer = null; }
		function buttons( list ) {
			var b = $( 'aian-btns' ); b.innerHTML = '';
			list.forEach( function ( x ) {
				var e = el( 'button' ); e.textContent = x[ 0 ]; if ( x[ 2 ] ) e.className = 'alt'; e.onclick = x[ 1 ]; b.appendChild( e );
			} );
		}
		function hand( t, warn ) { $( 'aian-hand' ).innerHTML = t ? ( warn ? '<span class="warn">' + esc( t ) + '</span>' : esc( t ) ) : ''; }
		function fail( text ) {
			busy = false; stopTimer(); pct( 100 );
			bar.className = 'err'; step( 0, 'থেমে গেছে' ); st( text, true );
			buttons( [ [ 'আবার চেষ্টা', run ] ] );
		}
		function copy() {
			var done = function () { hand( 'লেখা কপি হয়েছে। বাংলা উইকির সম্পাদনা বাক্সে পেস্ট করুন।' ); };
			if ( navigator.clipboard && navigator.clipboard.writeText ) navigator.clipboard.writeText( result.text ).then( done, fallback );
			else fallback();
			function fallback() {
				var t = $( 'aian-text' ); $( 'aian-prev' ).open = true; t.focus(); t.select();
				try { document.execCommand( 'copy' ); done(); } catch ( e ) { hand( 'নিজে বেছে কপি করুন।' ); }
			}
		}

		// বাংলা উইকিতে খোলা ও লেখা পাঠানো
		var hs = null;
		function openWiki() {
			if ( hs ) hs.stop();
			var en = result.en, bn = result.bn, text = result.text;
			var w = window.open( editUrl( bn, en ), '_blank' );
			if ( !w ) { hand( 'ব্রাউজার নতুন পাতা খুলতে দেয়নি (পপ-আপ আটকানো)। অনুমতি দিয়ে আবার চাপুন।', true ); return; }
			hand( 'বাংলা উইকির সম্পাদনা পাতা খুলছে। সেখানে সহায়ক স্ক্রিপ্ট লেখাটা নিজে বসাবে…' );
			var tries = 0, sent = false, finished = false, iv;
			function onMsg( ev ) {
				if ( ev.source !== w || !/^https:\/\/bn\.(?:m\.)?wikipedia\.org$/.test( ev.origin ) ) return;
				var d = ev.data || {};
				if ( d.type === 'aian-ready' && !sent ) {
					sent = true;
					w.postMessage( { type: 'aian-text', en: en, bn: bn, text: text, summary: summaryFor( en ) }, ev.origin );
					hand( 'লেখা পাঠানো হয়েছে, বাক্সে বসানো হচ্ছে…' );
				} else if ( d.type === 'aian-done' ) {
					finished = true; stop();
					if ( d.ok ) hand( '✓ বাংলা উইকির সম্পাদনা বাক্সে লেখা বসেছে। সেখানে দেখে নিয়ে প্রকাশ করুন।' );
					else hand( 'বাক্সে বসানো যায়নি' + ( d.msg ? ': ' + d.msg : '' ) + '। "লেখা কপি" চেপে নিজে পেস্ট করুন।', true );
				}
			}
			function stop() { clearInterval( iv ); window.removeEventListener( 'message', onMsg ); }
			window.addEventListener( 'message', onMsg );
			iv = setInterval( function () {
				tries++;
				if ( finished ) return stop();
				if ( w.closed || tries > 240 ) {
					stop();
					hand( sent ? 'বাংলা উইকির পাতা থেকে খবর আসেনি। বাক্সে লেখা না থাকলে "লেখা কপি" চেপে পেস্ট করুন।' :
						'বাংলা উইকির পাতা সাড়া দেয়নি (সহায়ক স্ক্রিপ্ট বসানো আছে কি না দেখুন)। "লেখা কপি" চেপে বাক্সে পেস্ট করুন।', true );
					return;
				}
				if ( !sent ) { try { w.postMessage( { type: 'aian-hello', en: en, bn: bn }, '*' ); } catch ( e ) {} }
			}, 1000 );
			hs = { stop: stop };
		}

		function showDone( extra ) {
			busy = false; stopTimer(); pct( 100 ); bar.className = '';
			step( 0, '✓ অনুবাদ তৈরি' );
			st( ( extra ? extra + ' ' : '' ) + fmt( result.text.length ) + ' অক্ষর। "বাংলা উইকিতে খোলো" চাপলে লেখাসহ সম্পাদনা পাতা খুলবে।' );
			var warns = ( result.html.match( /class="warn"/g ) || [] ).length;
			$( 'aian-det' ).style.display = '';
			$( 'aian-sum' ).textContent = warns ? 'যাচাইয়ের ফল: ' + fmt( warns ) + 'টি বিষয় দেখে নিন' : 'যাচাইয়ের ফল: সব ঠিক';
			$( 'aian-res' ).innerHTML = result.html;
			$( 'aian-prev' ).style.display = '';
			$( 'aian-text' ).value = result.text;
			buttons( [ [ 'বাংলা উইকিতে খোলো', openWiki ], [ 'লেখা কপি', copy, true ], [ 'নতুন করে অনুবাদ', function () {
				if ( window.confirm( 'আবার অনুবাদ করলে আবার Gemini-এর খরচ হবে। করবেন?' ) ) run();
			}, true ] ] );
		}

		var en = '', bn = '';
		async function run() {
			if ( busy ) return;
			busy = true; bar.className = ''; bar.style.display = ''; expected = 0; hand( '' );
			$( 'aian-det' ).style.display = 'none'; $( 'aian-prev' ).style.display = 'none'; $( 'aian-res' ).innerHTML = '';
			ctrl = window.AbortController ? new AbortController() : null;
			buttons( [ [ 'থামাও', function () { if ( ctrl ) ctrl.abort(); }, true ] ] );
			startTimer(); pct( null );
			try {
				var t = await translateArticle( {
					key: key, model: $( 'aian-model' ).value, out: modelOut(), en: en, bn: bn, signal: ctrl && ctrl.signal,
					step: function ( n, s ) { step( n, s ); pct( n === 2 && expected ? 1 : null ); },
					status: function ( s ) { st( s ); },
					expect: function ( n ) { expected = n; },
					progress: function ( n ) {
						var p = expected ? Math.min( 99, Math.round( n / expected * 100 ) ) : 0;
						pct( expected ? p : null );
						st( fmt( n ) + ' অক্ষর এসেছে' + ( expected ? ' (প্রায় ' + bnNum( p ) + '%)' : '' ) );
					}
				} );
				if ( !t.raw.trim() ) throw Object.assign( new Error( 'Gemini কোনো লেখা ফেরত দেয়নি' + ( t.finish ? ' (' + t.finish + ')' : '' ) + '।' ), { ai: true } );
				step( 3, 'পরিষ্কার ও যাচাই' ); pct( null ); st( '' );
				await loadBadHosts();
				var td = tidy( t.raw );
				var items = await runChecks( t.src.text, td.text, t.finish );
				result = { en: en, bn: bn, text: td.text, html: checksHtml( items, td.notes ), t: Date.now() };
				if ( !save( K_LAST, result ) ) localStorage.removeItem( K_LAST );
				showDone();
			} catch ( e ) { fail( e.message || 'কিছু একটা ভুল হয়েছে।' ); }
		}
		$( 'aian-go2' ).onclick = function () {
			var b = clean( $( 'aian-bn' ).value );
			if ( !b || !info ) return;
			save( K_MODEL, $( 'aian-model' ).value );
			en = info.title; bn = b;
			var last = load( K_LAST, null );
			if ( last && last.en === en && last.bn === bn && Date.now() - last.t < 864e5 ) {
				bar.style.display = '';
				loadBadHosts().then( function () {
					result = last;
					result.text = stripBadLinks( fixLinks( result.text ).text ).text;
					showDone( 'আগের অনুবাদ থেকে (নতুন করে Gemini ডাকা হয়নি)।' );
				} );
				return;
			}
			run();
		};
		keyArea();
	}

	if ( window.__aiAnubadTest ) window.__aiAnubadTest.api = { tidy: tidy, startSite: startSite };
	if ( document.readyState === 'loading' ) document.addEventListener( 'DOMContentLoaded', startSite ); else startSite();
}() );
