#!/bin/sh
# Run before every commit that changes assets/. It stamps the pages with a short code made
# from the style and script files, so browsers never pair an old saved style with a new page.
cd "$(dirname "$0")/.." || exit 1
v=$(cat assets/*.css assets/*.js | sha1sum | cut -c1-8)
sed -i -E "s#(href|src)=\"(/?)assets/([a-z-]+\.(css|js))(\?v=[0-9a-f]*)?\"#\1=\"\2assets/\3?v=$v\"#g" *.html
echo "stamped $v"
# The book, district and place pages are copies of the stamped pages, so write them again.
node tools/build-pages.js
