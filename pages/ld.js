const files = document.querySelector('#goF form').fileattached;
files.onchange = () => COPY_FILES(files, document.getElementById('ldFiles'));
