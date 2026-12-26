# Runs inside the website's container. Fails if the page or any picture, font, style or script it uses is missing.
site=http://127.0.0.1
root=/usr/share/nginx/html

for try in 1 2 3 4 5 6 7 8 9 10; do
    wget -qO /dev/null $site/ && break
    [ $try = 10 ] && { echo "The site didn't start"; exit 1; }
    sleep 1
done

files=$( { grep -oE '(src|href)="[^"]+"' $root/index.html | cut -d'"' -f2
           grep -oE 'srcset="[^"]+"' $root/index.html | cut -d'"' -f2 | tr ',' '\n' | awk '{print $1}'
           grep -oE 'url\([^)]+\)' $root/style.css | sed 's/^url(//; s/)$//'
         } | grep -vE '^(https?:|mailto:|#)' | sort -u )
[ -n "$files" ] || { echo "Found no files to check"; exit 1; }

failed=0
for file in $files; do
    if wget -qO /dev/null "$site/$file"; then echo "ok       $file"; else echo "MISSING  $file"; failed=1; fi
done
exit $failed
