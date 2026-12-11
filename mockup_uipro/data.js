const DATA={
 depo:"Depo Contoh", periode:"Des 2026", tgl:"11 Des", tg:0.36, hkSisa:16, hkTotal:25,
 sales:{akt:1380,target:4200}, // juta rupiah
 need:176, rr:153, growthM:-4.2, growthY:8.6,
 ca:{a:412,t:520}, sr:{a:0.58,t:0.65}, lpc:{a:4.1,t:5.0}, gs:{a:96,t:210},
 alerts:[
  {l:"r",t:"4 dari 8 salesman pace di bawah 80%",d:"Terendah: Salesman F (pace 62%)"},
  {l:"r",t:"Strike rate 58% vs target 65%",d:"EC rendah di 3 salesman"},
  {l:"y",t:"LPC 4,1 vs target 5,0",d:"SKU fokus belum merata"},
  {l:"g",t:"Outlet aktif (CA) naik 6% vs bulan lalu",d:"Pertahankan rangkul outlet baru"}],
 tim:[
  {n:"Salesman F",tim:"Tim 2",akt:118,t:330,ec:9.1,ect:13},
  {n:"Salesman C",tim:"Tim 1",akt:131,t:340,ec:10.4,ect:13},
  {n:"Salesman H",tim:"Tim 2",akt:150,t:380,ec:11.0,ect:13},
  {n:"Salesman A",tim:"Tim 1",akt:176,t:420,ec:12.2,ect:14},
  {n:"Salesman D",tim:"Tim 3",akt:190,t:430,ec:13.5,ect:14},
  {n:"Salesman B",tim:"Tim 1",akt:212,t:440,ec:14.1,ect:14},
  {n:"Salesman E",tim:"Tim 3",akt:204,t:410,ec:14.6,ect:14},
  {n:"Salesman G",tim:"Tim 3",akt:199,t:380,ec:13.9,ect:13}],
 kat:[{n:"Susu & Dairy",akt:420,t:1250},{n:"Minuman",akt:360,t:1000},{n:"Snack",akt:310,t:820},{n:"Mie & Pasta",akt:190,t:700},{n:"Lainnya",akt:100,t:430}],
 outlet:[
  {n:"Toko Makmur Jaya",s:"Salesman F",hari:"Senin",x:"Belum order 21 hari",l:"r"},
  {n:"Warung Bu Sari",s:"Salesman C",hari:"Selasa",x:"Belum order 14 hari",l:"r"},
  {n:"Toko Berkah 2",s:"Salesman H",hari:"Rabu",x:"Belum dikunjungi 10 hari",l:"y"},
  {n:"Minimarket Sumber",s:"Salesman A",hari:"Kamis",x:"Order turun 40% vs bln lalu",l:"y"},
  {n:"Kios Pak Anto",s:"Salesman D",hari:"Jumat",x:"Belum order 9 hari",l:"y"}]
};
const rag=r=>r>=1?'g':r>=0.8?'y':'r';
const ragTxt={g:'Sesuai target',y:'Waspada',r:'Di bawah target'};
const jt=v=>'Rp '+(v>=1000?(v/1000).toLocaleString('id-ID',{maximumFractionDigits:2})+' M':Math.round(v).toLocaleString('id-ID')+' jt');
const pc=v=>(v*100).toLocaleString('id-ID',{maximumFractionDigits:0})+'%';
const nf=(v,d=0)=>v.toLocaleString('id-ID',{minimumFractionDigits:d,maximumFractionDigits:d});
