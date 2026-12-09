const titles = ['Low water','Drift','Meridian','Inland sea','Returning']
const seek = document.querySelector('input[type=range]')
const play = document.querySelector('#play')
const buttons = titles.map((title,i)=>{
  const button = document.createElement('button')
  button.innerHTML = '<span>0'+(i+1)+'</span>'+title+'<span>1:00</span>'
  button.onclick = () => selectTrack(i)
  document.querySelector('.tracks').append(button)
  return button
})
let index, audio, source, start, timer
function show(seconds) {
  seek.value = seconds
  document.querySelector('#elapsed').textContent = seconds===60 ? '1:00' : '0:'+String(seconds).padStart(2,'0')
}
function stop() {
  clearInterval(timer)
  if (source) {
    source.onended = null
    source.stop()
    source = null
  }
  play.textContent = 'Play'
}
function selectTrack(i) {
  const resume = !!source
  stop()
  index = (i+titles.length)%titles.length
  document.querySelector('#track').textContent = titles[index]
  buttons.forEach((button,n)=>button.setAttribute('aria-current',n===index))
  show(0)
  if (resume) listen()
}
// Render a short sequence of fading tones for each selection.
function listen() {
  stop()
  audio ??= new AudioContext()
  audio.resume()
  const rate = 16000
  const buffer = audio.createBuffer(1,60*rate,rate)
  const samples = buffer.getChannelData(0)
  const scale = [0,3,7,10,14,15,19]
  for (let n=0;n<60;n++) {
    const pitch = scale[(n*(index+1)+Math.floor(n/4))%scale.length]
    const frequency = 130.81 * 2**((pitch+index*2)/12)
    for (let j=0;j<Math.min(4,60-n)*rate;j++) {
      const t = j/rate
      samples[n*rate+j] += .12*Math.sin(2*Math.PI*frequency*t)*Math.min(1,t*12)*Math.exp(-1.6*t)*Math.min(1,(60-n-t)*4)
    }
  }
  source = audio.createBufferSource()
  source.buffer = buffer
  source.connect(audio.destination)
  source.onended = () => { stop(); show(0) }
  const offset = Number(seek.value)%60
  start = audio.currentTime-offset
  source.start(0,offset)
  timer = setInterval(()=>show(Math.floor(audio.currentTime-start)),250)
  play.textContent = 'Pause'
}
play.onclick = () => source ? stop() : listen()
seek.oninput = () => { show(Number(seek.value)); if (source) clearInterval(timer) }
seek.onchange = () => { if (source) listen() }
document.querySelector('#next').onclick = () => selectTrack(index+1)
document.querySelector('#previous').onclick = () => selectTrack(index-1)
selectTrack(2)
