import * as THREE from "three";

const sceneRoot = document.querySelector("#scene");
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x9bb9c8);
scene.fog = new THREE.Fog(0x9bb9c8, 65, 180);

const camera = new THREE.PerspectiveCamera(48, 1, 0.1, 300);
let cameraRadius = 38;
let cameraAngle = Math.PI * 0.22;
const target = new THREE.Vector3(0, 0, 0);

const renderer = new THREE.WebGLRenderer({antialias:true, powerPreference:"low-power"});
renderer.setPixelRatio(Math.min(devicePixelRatio, 1.6));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.outputColorSpace = THREE.SRGBColorSpace;
sceneRoot.appendChild(renderer.domElement);

scene.add(new THREE.HemisphereLight(0xdceeff, 0x52634b, 2.0));
const sun = new THREE.DirectionalLight(0xfff0d4, 2.2);
sun.position.set(-25, 45, 20);
sun.castShadow = true;
sun.shadow.mapSize.set(1024,1024);
scene.add(sun);

function mat(color, roughness=0.85, metalness=0){return new THREE.MeshStandardMaterial({color,roughness,metalness});}
function box(parent,name,size,pos,material){const m=new THREE.Mesh(new THREE.BoxGeometry(...size),material);m.name=name;m.position.set(...pos);m.castShadow=true;m.receiveShadow=true;parent.add(m);return m;}

const ground= new THREE.Mesh(new THREE.PlaneGeometry(180,180),mat(0x5d8b59));
ground.rotation.x=-Math.PI/2;ground.position.y=-.12;ground.receiveShadow=true;scene.add(ground);

// Jalan dan halaman depot
box(scene,"Jalan utama",[180,.12,10],[0,0,18],mat(0x303741));
box(scene,"Halaman depot",[48,.15,38],[12,.02,-12],mat(0x858d8d));
box(scene,"Akses depot",[8,.13,34],[-20,.01,-5],mat(0x353b43));
for(let x=-82;x<90;x+=12)box(scene,"Marka jalan",[5,.025,.18],[x,.08,18],mat(0xf5e9b5));

// Bangunan kantor dan garasi
box(scene,"Kantor PO",[10,5,9],[-8,2.5,-19],mat(0xe1d5b8));
box(scene,"Atap kantor",[10.8,.45,9.8],[-8,5.2,-19],mat(0x31516d));
box(scene,"Garasi",[22,6,12],[22,3,-25],mat(0xc4d0d8));
box(scene,"Atap garasi",[23,.5,13],[22,6.2,-25],mat(0x263f5c));
box(scene,"Pintu garasi",[8,3.5,.15],[22,1.9,-18.9],mat(0x536d80));

// Bangunan kota sederhana sebagai placeholder lingkungan
const buildingColors=[0xd7c7a7,0xaabdc7,0xd0b9a8,0xb5c8b1,0xc8c6d8];
for(let i=0;i<14;i++){
  const x=-55+(i%7)*17, z=-42+Math.floor(i/7)*72;
  const h=5+(i*7%12);
  box(scene,"Bangunan kota",[7,h,8],[x,h/2,z],mat(buildingColors[i%buildingColors.length]));
}

// Bus coach Indonesia bergaya Jetbus 3 SHD (prototipe low-poly, bukan replika presisi)
const bus = new THREE.Group();
bus.name="Bus Jetbus 3 SHD";
bus.position.set(12,0,-5);
scene.add(bus);
const red=mat(0xc9232d), white=mat(0xf2f2ed), dark=mat(0x101d2a,.35), glass=mat(0x142b3b,.22,.15), rubber=mat(0x151719), chrome=mat(0xb9c4c9,.3,.65);
box(bus,"Bodi utama",[3.15,3.45,10.8],[0,2.0,0],red);
box(bus,"Skirt bawah",[3.2,.52,10.6],[0,.48,0],dark);
box(bus,"Atap",[3.16,.18,10.85],[0,3.78,0],white);
// Kaca sisi kiri dan kanan
for(const side of [-1,1]){
  box(bus,"Kaca samping",[.045,1.28,8.65],[side*1.59,2.82,-.15],glass);
  for(let i=0;i<8;i++)box(bus,"Pilar kaca",[.075,1.38,.10],[side*1.625,2.82,-4.0+i*1.1],white);
  box(bus,"Lis livery",[.06,.2,9.9],[side*1.62,1.55,0],white);
}
// Kaca depan dibuat miring sedikit dengan panel lebar
const windshield=box(bus,"Kaca depan",[2.72,1.35,.07],[0,2.9,5.42],glass);
windshield.rotation.x=-.12;
box(bus,"Kaca depan bawah",[2.65,.36,.07],[0,1.95,5.43],glass);
box(bus,"Kaca belakang",[2.55,1.05,.07],[0,2.8,-5.43],glass);
box(bus,"Panel tujuan",[1.4,.24,.09],[0,3.55,5.43],dark);
box(bus,"Bumper depan",[3.18,.3,.28],[0,.42,5.48],white);
box(bus,"Bumper belakang",[3.18,.3,.28],[0,.42,-5.48],white);
box(bus,"Grille",[1.0,.22,.08],[0,1.2,5.48],dark);
for(const s of [-1,1]){
  box(bus,"Lampu utama",[.5,.27,.12],[s*1.12,.95,5.48],white);
  box(bus,"Lampu kabut",[.28,.12,.1],[s*.92,.67,5.5],mat(0xffe5a0));
  box(bus,"Lengan spion",[.12,.12,.85],[s*1.75,2.8,4.8],dark);
  box(bus,"Spion",[.22,.42,.28],[s*1.82,2.82,5.1],dark);
}
// Pintu sisi kiri bus (sisi kiri kendaraan)
box(bus,"Pintu penumpang",[.06,2.05,1.0],[-1.64,1.55,3.45],white);
box(bus,"Kaca pintu",[.07,.85,.8],[-1.68,2.15,3.45],glass);
// As roda tiga, enam roda
for(const z of [3.7,-2.55,-3.9]){
  for(const s of [-1,1]){
    const wheel=new THREE.Mesh(new THREE.CylinderGeometry(.59,.59,.34,24),rubber);
    wheel.rotation.z=Math.PI/2;wheel.position.set(s*1.68,.62,z);wheel.castShadow=true;bus.add(wheel);
    const rim=new THREE.Mesh(new THREE.CylinderGeometry(.29,.29,.37,20),chrome);
    rim.rotation.z=Math.PI/2;rim.position.set(s*1.68,.62,z);bus.add(rim);
    const hub=new THREE.Mesh(new THREE.CylinderGeometry(.1,.1,.39,16),dark);
    hub.rotation.z=Math.PI/2;hub.position.set(s*1.68,.62,z);bus.add(hub);
  }
}
box(bus,"Strip livery samping",[.07,.16,9.8],[-1.64,1.85,0],white);
box(bus,"Strip livery sisi kanan",[.07,.16,9.8],[1.64,1.85,0],white);

// Pagar pembatas dan pepohonan sederhana
for(let i=0;i<12;i++){
  const x=-35+i*6;
  const trunk=new THREE.Mesh(new THREE.CylinderGeometry(.18,.22,1.6,7),mat(0x73523b));trunk.position.set(x,.8,-53);scene.add(trunk);
  const crown=new THREE.Mesh(new THREE.SphereGeometry(1.4,8,6),mat(0x397449));crown.position.set(x,2.4,-53);crown.scale.y=1.1;scene.add(crown);
}

function updateCamera(){
  camera.position.set(target.x+Math.sin(cameraAngle)*cameraRadius, cameraRadius*.72, target.z+Math.cos(cameraAngle)*cameraRadius);
  camera.lookAt(target);
}
function resize(){
  const w=sceneRoot.clientWidth,h=sceneRoot.clientHeight;
  camera.aspect=w/h;camera.updateProjectionMatrix();renderer.setSize(w,h,false);
}
window.addEventListener("resize",resize);resize();updateCamera();

function animate(){requestAnimationFrame(animate);renderer.render(scene,camera);}
animate();

// UI prototipe: pembelian chassis lalu pemilihan karoseri dan model bodi.
const $=id=>document.getElementById(id);
let companyCash = 5000000000;
let ownedChassis = [];
let selectedChassis = null;
let selectedBuilder = null;
let selectedBody = null;
let completedBuses = 1;
const chassisCatalog = [
  {name:"Hino RM 280",brand:"Hino",axle:"6x2",price:1850000000,desc:"Chassis coach 3 as untuk layanan antarkota."},
  {name:"Hino RK 280",brand:"Hino",axle:"4x2",price:1550000000,desc:"Chassis bus besar 2 as."},
  {name:"Scania K250",brand:"Scania",axle:"4x2",price:2850000000,desc:"Chassis coach untuk layanan antarkota."},
  {name:"Scania K360",brand:"Scania",axle:"6x2",price:3900000000,desc:"Chassis premium 3 as untuk armada AKAP."},
  {name:"Scania K410",brand:"Scania",axle:"6x2",price:4450000000,desc:"Chassis coach premium."},
  {name:"MAN RR2",brand:"MAN",axle:"4x2",price:3100000000,desc:"Chassis coach untuk bus besar."},
  {name:"MAN RR4",brand:"MAN",axle:"6x2",price:3850000000,desc:"Chassis coach 3 as."},
  {name:"Mercedes-Benz OH 1626",brand:"Mercedes-Benz",axle:"6x2",price:2100000000,desc:"Chassis bus besar untuk berbagai konfigurasi bodi."},
  {name:"Mercedes-Benz OC 500 RF",brand:"Mercedes-Benz",axle:"6x2",price:3650000000,desc:"Chassis coach premium."},
  {name:"Volvo B11R",brand:"Volvo",axle:"6x2",price:4200000000,desc:"Chassis coach premium jarak jauh."}
];
const builders = ["Adiputro","Laksana","New Armada","Tentrem","Morodadi Prima"];
const bodyCatalog = [
  {name:"Jetbus 3 SHD",builder:"Adiputro",price:950000000,style:"SHD"},
  {name:"Jetbus 5 SHD",builder:"Adiputro",price:1250000000,style:"SHD"},
  {name:"SR3 HD Prime",builder:"Laksana",price:1050000000,style:"HD"},
  {name:"SR3 XHD Prime",builder:"Laksana",price:1180000000,style:"XHD"},
  {name:"Skylander R25",builder:"New Armada",price:1150000000,style:"SHD"},
  {name:"Skylander R22",builder:"New Armada",price:980000000,style:"HD"},
  {name:"Avante H8",builder:"Tentrem",price:1100000000,style:"SHD"},
  {name:"Coach SHD (custom)",builder:"Morodadi Prima",price:1080000000,style:"SHD"},
  {name:"Coach HD (custom)",builder:"Morodadi Prima",price:930000000,style:"HD"},
  {name:"Coach HDD (custom)",builder:"Morodadi Prima",price:1180000000,style:"HDD"},
  {name:"Bus Medium (custom)",builder:"Morodadi Prima",price:720000000,style:"Medium"}
];
function rupiah(n){return "Rp "+Math.round(n).toLocaleString("id-ID");}
function refreshDashboard(){
  $("money").textContent=rupiah(companyCash);
  $("fleet").textContent=completedBuses+" BUS";
  $("message").textContent="Kas perusahaan diperbarui. Chassis dan bodi dibeli secara terpisah.";
}
function showModal(title,html){$("modalTitle").textContent=title;$("modalContent").innerHTML=html;$("modal").classList.remove("hidden");}
function closeModal(){$("modal").classList.add("hidden");}
function showFleet(){
  const current=ownedChassis.length?ownedChassis.map((c,i)=>`<li>${c.name} — ${c.status}</li>`).join(""):"<li>Belum ada chassis baru yang dibeli.</li>";
  showModal("Manajemen armada",`<p>Armada jadi: ${completedBuses} bus. Chassis dalam proses: ${ownedChassis.length}.</p><ul>${current}</ul><button class="modal-action" id="startBuy">＋ Beli chassis baru</button>`);
  $("startBuy").onclick=showChassisCatalog;
}
function showChassisCatalog(){
  const cards=chassisCatalog.map((c,i)=>`<button class="catalog-option" data-chassis="${i}"><b>${c.name}</b><small>${c.brand} · ${c.axle} · ${rupiah(c.price)}</small><small>${c.desc}</small></button>`).join("");
  showModal("1. Pilih chassis",`<p>Bus yang dibeli akan datang sebagai chassis tanpa bodi. Pilih basis kendaraan terlebih dahulu.</p><div class="catalog-list">${cards}</div><p class="cash-note">Kas tersedia: ${rupiah(companyCash)}</p>`);
  document.querySelectorAll("[data-chassis]").forEach(btn=>btn.onclick=()=>{
    const c=chassisCatalog[Number(btn.dataset.chassis)];
    if(companyCash<c.price){showModal("Kas tidak cukup",`<p>Harga ${c.name}: ${rupiah(c.price)}. Kas perusahaan: ${rupiah(companyCash)}.</p><button class="modal-action" id="backChassis">Kembali</button>`);$("backChassis").onclick=showChassisCatalog;return;}
    selectedChassis=c;showBuilderCatalog();
  });
}
function showBuilderCatalog(){
  const cards=builders.map((b,i)=>`<button class="catalog-option" data-builder="${i}"><b>${b.trim()}</b><small>Pilih karoseri untuk membangun bodi bus.</small></button>`).join("");
  showModal("2. Pilih karoseri",`<p>Chassis pilihan: <b>${selectedChassis.name}</b></p><div class="catalog-list">${cards}</div>`);
  document.querySelectorAll("[data-builder]").forEach(btn=>btn.onclick=()=>{selectedBuilder=builders[Number(btn.dataset.builder)].trim();showBodyCatalog();});
}
function showBodyCatalog(){
  const choices=bodyCatalog.filter(b=>b.builder===selectedBuilder);
  const cards=choices.length?choices.map((b,i)=>`<button class="catalog-option" data-body="${i}"><b>${b.name}</b><small>${b.style} · Biaya bodi ${rupiah(b.price)}</small></button>`).join(""):`<p>Katalog model untuk ${selectedBuilder} akan ditambahkan. Pilih karoseri lain untuk prototipe ini.</p>`;
  showModal("3. Pilih model bodi",`<p>Karoseri: <b>${selectedBuilder}</b></p><div class="catalog-list">${cards}</div><button class="modal-action secondary-action" id="backBuilder">Kembali ke karoseri</button>`);
  if(choices.length){document.querySelectorAll("[data-body]").forEach(btn=>btn.onclick=()=>{selectedBody=choices[Number(btn.dataset.body)];showBuildConfirmation();});}
  $("backBuilder").onclick=showBuilderCatalog;
}
function showBuildConfirmation(){
  const total=selectedChassis.price+selectedBody.price;
  showModal("4. Konfirmasi pembuatan bus",`<p><b>Chassis:</b> ${selectedChassis.name}<br><b>Karoseri:</b> ${selectedBuilder}<br><b>Model bodi:</b> ${selectedBody.name}</p><p>Harga chassis: ${rupiah(selectedChassis.price)}<br>Biaya bodi: ${rupiah(selectedBody.price)}<br><b>Total: ${rupiah(total)}</b></p><p>Setelah dikonfirmasi, bus masuk proses pembuatan dan akan ditambahkan ke armada prototipe.</p><button class="modal-action" id="confirmBuild">Konfirmasi pembelian</button><button class="modal-action secondary-action" id="cancelBuild">Batal</button>`);
  $("cancelBuild").onclick=showBodyCatalog;
  $("confirmBuild").onclick=()=>{
    if(companyCash<total){showModal("Kas tidak cukup",`<p>Total kebutuhan ${rupiah(total)}, sedangkan kas tersedia ${rupiah(companyCash)}.</p><button class="modal-action" id="backToCatalog">Kembali</button>`);$("backToCatalog").onclick=showChassisCatalog;return;}
    companyCash-=total;ownedChassis.push({name:selectedChassis.name,status:"Selesai — "+selectedBuilder+" "+selectedBody.name});completedBuses++;refreshDashboard();
    showModal("Bus berhasil dibuat",`<p>Chassis <b>${selectedChassis.name}</b> telah dipasangkan dengan bodi <b>${selectedBody.name}</b> dari <b>${selectedBuilder}</b>.</p><p>Bus baru ditambahkan ke jumlah armada. Pada versi berikutnya, bentuk 3D setiap model bodi akan dibuat berbeda.</p><button class="modal-action" id="doneBuild">Selesai</button>`);
    $("doneBuild").onclick=closeModal;
  };
}
$("closeModal").onclick=closeModal;
$("rotateLeft").onclick=()=>{cameraAngle-=.16;updateCamera();};
$("rotateRight").onclick=()=>{cameraAngle+=.16;updateCamera();};
$("zoomIn").onclick=()=>{cameraRadius=Math.max(19,cameraRadius-3);updateCamera();};
$("zoomOut").onclick=()=>{cameraRadius=Math.min(70,cameraRadius+3);updateCamera();};
$("busInfo").onclick=()=>showModal("Jetbus 3 SHD","<p>Armada #001 adalah bus coach SHD bergaya Indonesia. Model saat ini masih prototipe low-poly dan akan disempurnakan.</p><ul><li>Kelas: AKAP / antarkota</li><li>Status: Siap di depot</li><li>Jumlah roda: 6</li></ul>");
$("routesBtn").onclick=()=>showModal("Manajemen trayek","<p>Menu trayek sedang disiapkan. Nantinya pemain dapat memilih kota asal, kota tujuan, terminal, jadwal, dan tarif.</p>");
$("fleetBtn").onclick=showFleet;
$("cityBtn").onclick=()=>showModal("Pilih kota awal","<p>Target peta mencakup seluruh Indonesia. Untuk prototipe ini, lokasi awal disetel ke Makassar. Daftar kota dan data peta offline akan ditambahkan pada tahap peta.</p>");
$("companyBtn").onclick=()=>showModal("Perusahaan PO",`<p>Nama perusahaan: PO Nusantara</p><p>Kas tersedia: ${rupiah(companyCash)}</p><p>Chassis dan bodi dibeli secara terpisah melalui menu Armada.</p>`);
$("menuBtn").onclick=()=>showModal("Menu utama","<p>City Bus Manager Mobile · Prototipe Three.js 0.2</p><p>Sistem pembelian chassis dan pemilihan karoseri sudah berupa alur interaktif prototipe. Simpan progres belum aktif.</p>");
refreshDashboard();

if("serviceWorker" in navigator){window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(err=>console.warn("Service worker:",err)));}
