const palettes = {
  Canopy: ['#789438','#216454'],
  Lagoon: ['#147bdd','#216454'],
  Caldera: ['#eb7017','#991429'],
  Glacier: ['#9bc3dd','#098990'],
  Orchid: ['#9f65c9','#203976'],
  Solstice: ['#d8ae64','#935318']
}
const garden = document.createElement('div')
garden.className = 'garden'
garden.setAttribute('aria-hidden','true')
garden.innerHTML = '<div class="fan"></div>'.repeat(4) + '<div class="pool"><canvas width="800" height="240"></canvas></div>'
document.querySelector('.shell').prepend(garden)

// Draw one light field. Compress distant ripples toward the back of the pool.
const canvas = garden.querySelector('canvas')
const context = canvas.getContext('2d')
const image = context.createImageData(canvas.width,canvas.height)
for (let y=0; y<canvas.height; y++) {
  for (let x=0; x<canvas.width; x++) {
    const u=x/43, v=12*Math.log(1+y/40)
    const a=u+.42*Math.sin(v*2+u)+.13*Math.sin(8*v-u*3)
    const b=v+.6*Math.cos(u*1.7)+.08*Math.sin(9*u+v*6)
    const wave=Math.sin(2*a+b)+Math.cos(3*b-a)+.48*Math.sin(5*a+3*b)
    const light= (170*Math.exp(-Math.abs(wave)*8)+62*Math.exp(-Math.abs(wave)*2)) *
      (.5+.47*Math.cos(a-b)) * Math.min(1,y/62)
    const i=4*(y*canvas.width+x)
    image.data[i]=light
    image.data[i+1]=light
    image.data[i+2]=light*.78
    image.data[i+3]=255
  }
}
context.putImageData(image,0,0)

const params = new URLSearchParams(location.search)
const palette = document.querySelector('#palette')
const fins = document.querySelector('#fins')
const water = document.querySelector('#water')
const previews = document.querySelectorAll('[data-preview]')
function applyColors(f,w) {
  document.documentElement.style.setProperty('--fins',f)
  document.documentElement.style.setProperty('--water',w)
  for (const link of previews) link.search = new URLSearchParams({fins:f,water:w})
  if (palette) {
    fins.value=f
    document.querySelector("#tokens").textContent = "--fins: "+f+";\n--water: "+w+";"
    water.value=w
    palette.value=Object.keys(palettes).find(key=>palettes[key].join() === [f,w].join()) || ''
  }
}
if (palette) {
  for (const name of Object.keys(palettes)) palette.add(new Option(name,name))
  palette.onchange=()=>applyColors(...palettes[palette.value])
  fins.oninput=water.oninput=()=>applyColors(fins.value,water.value)
}
const colors=['fins','water'].map(key=>params.get(key))
const defaults = palettes[document.body.dataset.palette] || ["--fins","--water"].map(key => getComputedStyle(document.documentElement).getPropertyValue(key).trim())
applyColors(...(colors.every(c=>/^#[\da-f]{6}$/i.test(c)) ? colors : defaults))
