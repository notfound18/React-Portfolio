import Navbar from './components/Navbar';
import DataImage from './data';
import { listTools, listProyek } from './data';
function App() {
  return (
    <>
      {/* Hero Section */}
      <div id="beranda">
        <div className="hero grid md:grid-cols-2  items-center pt-10 xl:gap-0 gap-6 grid-cols-1">
          <div className="animate__animated animate__fadeInUp animate__delay-3s">
            <div className="flex items-center gap-3 mb-6 bg-zinc-800 w-fit p-4 rounded-2xl">
              <img src={DataImage.HeroImage} alt="Hero Image" className="w-10 rounded-md" loading="lazy" />
              <q>Code yang baik itu, code yang bisa dibaca dan dipahami orang lain.🚀 </q>
            </div>
            <h1 className="text-5xl/tight font-bold mb-6">Hi, Saya Dafi Ahmad Fahrezi</h1>
            <p className="text-base/relaxed mb-6 opacity-50">
              Saya mempunyai ketertarikan dalam bidang programming dan UI/UX Designer, terutama pada pembuatan website dan desain ketertarikan saya dalam bidang ini, saya sangat anthusias untuk terus belajar dan mengembangkan keterampilan
              saya dalam bidang ini, serta berkontribusi pada proyek-proyek yang menarik dan bermanfaat.
            </p>
            <div className="flex items-center sm:gap-4 gap-2">
              <a href="#" className="bg-violet-700 p-4 rounded-2xl hover:bg-violet-600">
                Download Cv <i className="ri-download-fill"></i>
              </a>
              <a href="#proyek" className="bg-zinc-700 p-4 rounded-2xl hover:bg-zinc-600">
                Lihat Proyek <i className="ri-arrow-down-line ri-lg"></i>
              </a>
            </div>
          </div>
          <img src={DataImage.HeroImage} alt="Hero Image" className="w-[500px] md:ml-auto animate__animated animate__fadeInUp animate__delay-4s rounded-2xl" loading="lazy" />
        </div>
      </div>
      {/* akhir Hero Sectiom */}
      {/* Bagian Tentang */}

      <div id="tentang">
        <div className="tentang mt-32 py-10">
          <div className="xl:w2/3 lg:w-2/3 w-full mx-auto p-7 bg-zinc-800 rounded-lg" data-aos="fade-up" data-duration="1000" data-aos-once="true">
            <img src={DataImage.HeroImage} alt="hero image" className="w-12 rounded-md mb-10 sm:hidden" loading="lazy" />
            <p className="text-base/loose mb-10">
              Hi, Saya Dafi Ahmad Fahrezi, seorang mahasiswa yang memiliki minat besar dalam bidang programming dan UI/UX Design. Saya sangat antusias untuk terus belajar dan mengembangkan keterampilan saya dalam bidang ini, serta
              berkontribusi pada proyek-proyek yang menarik dan bermanfaat. Saya percaya bahwa dengan tekad dan semangat yang tinggi, saya dapat mencapai tujuan saya dalam dunia teknologi dan desain, serta memberikan dampak positif melalui
              karya-karya saya.
            </p>

            {/* image data */}
            <div className="flex items-center justify-between">
              <img src={DataImage.HeroImage} alt="image" className="w-12 rounded-md" loading="lazy" />
              <div className="flex items-center gap-6">
                <div>
                  <h1 className="text-4xl mb-1">
                    5<span className="text-violet-500">+</span>
                  </h1>
                  <p>Proyek Selesai</p>
                </div>
                <div>
                  <h1 className="text-4xl mb-1">
                    1<span className="text-violet-500">+</span>
                  </h1>
                  <p>Pengalaman Kerja</p>
                </div>
              </div>
            </div>
          </div>

          <div className="tools mt-32">
            <h1 className="text-4xl/snug font-bold mb-4" data-aos="fade-up" data-duration="1000" data-aos-once="true">
              Tools yang dipakai
            </h1>
            <p className="xl:w-2/5 lg:w-2/4 md:w-2/3 sm:w-3/4 text-base/loose opacity-50" data-aos="fade-up" data-oas-duration="1000" data-aos-delay="300" data-aos-once="true">
              Berikut ini beberapa tools yang biasa saya pakai untuk pembuatan webite ataupun design
            </p>
            <div className="tools-box mt-14 grid lg:grid-cols-4 md:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-4">
              {listTools.map((tool) => (
                <div className="flex items-center gap-2 p-3 border border-zinc-600 rounded-md hover:bg-zinc-800 group" key={tool.id} data-aos="fade-up" data-aos-duration="1000" data-aos-delay={tool.dad} data-aos-once="true">
                  <img src={tool.gambar} alt="Tools Image" className="w-14 bg-zinc-800 p-1 group-hover:bg-zinc-900" loading="lazy" />
                  <div>
                    <h4 className="font-bold">{tool.nama}</h4>
                    <p className="opacity-50">{tool.ket}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      {/* Akhir Tentang */}

      {/* Bagian Proyek */}
      <div id="proyek" className="proyek mt-32 py-10">
        <div className="proyek mt-32 py-10">
          <h1 className="text-center text-4xl font-bold mb-2 " data-aos="fade-up" data-duration="1000" data-aos-once="true">
            Proyek
          </h1>
          <p className="text-base/loose text-center opacity-50" data-aos="fade-up" data-duration="1000" data-aos-delay="300" data-aos-once="true">
            Berikut ini beberapa proyek yang telah saya buat.
          </p>
        </div>
        <div className="proyek-box mt-14 grid lg:grid-cols-3 sm:grid-cols2 grid-cols-1 gap-4">
          {listProyek.map((proyek) => (
            <div key={proyek.id} className="p-4 bg-zinc-800 rounded-md" data-aos="fade-up" data-duration="1000" data-aos-delay={proyek.dad} data-aos-once="true">
              <img src={proyek.gambar} alt="Proyek Image" loading="lazy" />
              <div>
                <h1 className="text-2xl font-bold my-4">{proyek.nama}</h1>
                <p className="text-base/loose mb-4">{proyek.desk}</p>

                <div className="flex flex-wrap gap-2">
                  {proyek.tools.map((tool, index) => (
                    <p className="py-1 px-3 border border-zinc-500  bg-zinc-600 rounded-md font-semibold" key={index}>
                      {tool}
                    </p>
                  ))}
                </div>
                <div className="mt-8 text-center">
                  <a href="#" className="bg-violet-700 p-3 rounded-lg block border border-zinc-600 hover:bg-violet-600">
                    Lihat Website
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* Akhir Proyek */}

      {/* Bagian Kontak */}
      <div id="kontak">
        <div className="kontak mt-32 sm:p-10 p-0">
          <h1 className="text-4xl mb-2 font-bold text-center" data-aos="fade-up" data-duration="1000" data-aos-once="true">
            Contact
          </h1>
          <p className="text-base/loose text-center mb-10 opacity-50" data-aos="fade-up" data-duration="1000" data-aos-delay="300" data-aos-once="true">
            Mari Terhubung dengan saya
          </p>
          <form
            action="https://formsubmit.co/daviahmad619@gmail.com"
            method="POST"
            className="bg-zinc-800 p-10 sm:w-fit w-full mx-auto  rounded-md"
            autoComplete="off"
            data-aos="fade-up"
            data-duration="1000"
            data-aos-delay="500"
            data-aos-once="true"
          >
            <div className="flex flex-col gap-6">
              <div className="flex flex-col gap-2">
                <label className="font-semibold">Nama Lengkap</label>
                <input type="text" name="nama" placeholder="Masukan Nama Lengkap" className="border border-zinc-500 p-2 rounded-md" required />
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <label className="font-semibold">Email</label>
              <input type="email" name="email" placeholder="Masukan Email..." className="border border-zinc-500 p-2 rounded-md" required />
            </div>
            <div className="flex flex-col gap-2">
              <label htmlFor="pesan" className="font-semibold">
                Pesan
              </label>
              <textarea name="pesan" id="pesan" cols={45} rows={7} placeholder="Pesan..." className="border border-zinc-500 p-2 rounded-md " required></textarea>
            </div>
            <div className="text-center">
              <button type="submit" className="bg-violet-700 p-3 rounded-lg w-full cursor-pointer border border-zinc-600 hover:bg-violet-600 mt-2">
                Kirim Pesan
              </button>
            </div>
          </form>
        </div>
      </div>
      {/* Bagian Kontak */}
    </>
  );
}

export default App;
