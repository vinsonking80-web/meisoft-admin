export function getDispositionContent (content) {
  let params = {};
  content.split(';').forEach(ctx => {
    let [key, value] = ctx.split('=');
    params[key.trim()] = value && value.trim().replace(/"/gi, '');
  });
  return params;
}

export function downloadExcel (res) {
  const fileName = getDispositionContent(res.headers['content-disposition']).filename
  const blobData = res.data
  const mime = 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
  download(blobData, fileName, mime)
}

export function downloadWord (res) {
  const fileName = getDispositionContent(res.headers['content-disposition']).filename
  const blobData = res.data
  const mime = 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
  download(blobData, fileName, mime)
}

export function downloadPdf (res) {
  const fileName = getDispositionContent(res.headers['content-disposition']).filename
  const blobData = res.data
  const mime = 'application/pdf'
  download(blobData, fileName, mime)
}

export function downloadZip (res) {
  const fileName = getDispositionContent(res.headers['content-disposition']).filename
  const blobData = res.data
  const mime = 'application/zip'
  download(blobData, fileName, mime)
}

function download(data, filename, mime, bom) {
  var blobData = (typeof bom !== 'undefined') ? [bom, data] : [data]
  var blob = new Blob(blobData, { type: mime || 'application/octet-stream' })
  var exportFileName = filename ? decodeURIComponent(filename) : filename;
  if (typeof window.navigator.msSaveBlob !== 'undefined') {
    window.navigator.msSaveBlob(blob, exportFileName)
  } else {
    var blobURL = window.URL.createObjectURL(blob)
    var tempLink = document.createElement('a')
    tempLink.style.display = 'none'
    tempLink.href = blobURL
    tempLink.setAttribute('download', exportFileName)
    if (typeof tempLink.download === 'undefined') {
      tempLink.setAttribute('target', '_blank')
    }
    document.body.appendChild(tempLink)
    tempLink.click()
    document.body.removeChild(tempLink)
    window.URL.revokeObjectURL(blobURL)
  }
}
