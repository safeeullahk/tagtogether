const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict')
const src=fs.readFileSync(process.argv[2]||__dirname+'/index.html','utf8').split('<script>')[1].split('</script>')[0]
let els={},saved,ctx={confirm:()=>true,localStorage:{getItem(){return saved},setItem(k,v){saved=v}},document:{getElementById:id=>els[id]??=make(),createElement:make}}
function make(tag){return tag==='canvas'?require('@napi-rs/canvas').createCanvas(1200,760):{style:{},children:[],value:'',append(a){this.children.push(a)},replaceChildren(){this.children=[]},setAttribute(){},reset(){},focus(){},scrollIntoView(){}}}
vm.createContext(ctx);const run=s=>vm.runInContext(s,ctx);run(src);els.sample.onclick();assert.equal(els.count.textContent,'3 gifts  ·  1 untagged  ·  1 to thank')
assert.equal(run("groups(rows)[0].length"),2);assert(!run("valid([{}])"));assert(run("valid(rows)"))
if(src.includes('function draft')){let canvas=els.desk.children[0].children.find(x=>x.toBuffer);fs.writeFileSync('card.png',canvas.toBuffer('image/png'));assert(run('draft(groups(rows)[0]).includes("kite")'))}
els.list.children[2].children.find(x=>x.textContent==='Match tag').onclick();els.who.value='Nana';els.form.onsubmit({preventDefault(){}});assert.equal(run('groups(rows).length'),2)
els.desk.children[0].children.find(x=>x.textContent==='Mark thanked').onclick();assert.equal(run('rows.filter(x=>x.done).length'),2);els.undo.onclick();assert.equal(run('rows.filter(x=>x.done).length'),0);assert.equal(JSON.parse(saved)[2].who,'Nana');console.log('Passed')
