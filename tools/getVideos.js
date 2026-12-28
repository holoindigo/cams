window.videos = [];
const addVideo = v => {
  const name = decodeURIComponent((v.currentSrc || v.src || '').split('?')[0].split('/').pop());
  if (name && !videos.includes(name)) { videos.push(name); console.log(videos); }
};
document.querySelectorAll('video').forEach(addVideo);
document.addEventListener('loadstart', e => addVideo(e.target), true);
