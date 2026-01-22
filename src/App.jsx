import DataImage, { listTools, listProyek } from "./data";

function App() {
  return (
    <>
      {/* Hero Section */}
      <div className="hero mx-auto max-w-7xl grid md:grid-cols-2 gap-8 items-center px-4 sm:px-6 lg:px-8 py-10 pt-20 grid-cols-1">
        <div className="animate__animated animate__fadeInUp animate__delay-2s">
          <div className="flex items-center gap-3 mb-6 bg-gradient-to-r from-blue-900 to-zinc-800 w-full sm:w-fit p-4 rounded-2xl border border-blue-700/40">
            <img
              src={DataImage.HeroImage}
              alt="Hero Image"
              className="w-10 rounded-md"
              loading="lazy"
            />
            <q className="text-sm text-blue-300 italic">
              latihan boy, sekolah ga buat lu masuk epos
              <span className="block text-blue-500 font-semibold">
                #IZIIINNNN #prinsip🙏
              </span>
            </q>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl leading-tight font-bold mb-6 text-blue-100">
            Hai, saya Assyifa Novi Wulandari
          </h1>

          <p className="text-zinc-400 leading-loose max-w-xl mb-8">
            Saya adalah siswa SMK dengan minat dan dedikasi tinggi di esports{" "}
            <span className="text-blue-400 font-semibold">Free Fire</span>,
            terbiasa bermain kompetitif dengan fokus mekanik, decision making,
            dan kerja sama tim untuk level profesional.
          </p>

          <div className="flex flex-col sm:flex-row flex-wrap items-center gap-3">
            <a
              href="#"
              aria-label="Download CV"
              className="inline-flex items-center gap-2 bg-blue-700 py-3 px-5 rounded-2xl hover:bg-blue-800 transition w-full sm:w-auto justify-center"
            >
              Download CV
              <i className="ri-download-line ri-lg" />
            </a>

            <a
              href="#proyek"
              aria-label="Lihat Proyek"
              className="inline-flex items-center gap-2 bg-blue-950 py-3 px-5 rounded-2xl hover:bg-blue-900 transition border border-blue-800 w-full sm:w-auto justify-center"
            >
              Lihat Proyek
              <i className="ri-arrow-down-line ri-lg" />
            </a>
          </div>
        </div>

        <img
          src={DataImage.HeroImage}
          alt="Hero Image"
          className="w-full max-w-sm sm:max-w-md md:max-w-[500px] rounded-2xl mx-auto md:ml-auto object-cover animate__animated animate__fadeInUp animate__delay-2s"
          loading="lazy"
        />
      </div>

      {/* Tentang Section */}
      <div className="tentang mt-32 py-10" id="tentang">
        <div className="xl:w-2/3 lg:w-3/4 w-full mx-auto p-6 md:p-8 bg-blue-950 rounded-lg border border-blue-900/50">
          <img
            src={DataImage.HeroImage}
            alt="Hero Image"
            className="hidden sm:block w-12 rounded-md mb-6"
            loading="lazy"
          />

          <p className="text-base leading-loose mb-10 text-blue-100">
            Saya terus mengembangkan kemampuan agar siap bersaing sebagai pemain
            esports Free Fire profesional.
          </p>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-center md:justify-between w-full md:w-2/3 mx-auto mt-10 gap-6">
          <img
            src={DataImage.HeroImage}
            alt="Hero Image"
            className="hidden sm:block w-12 rounded-md"
            loading="lazy"
          />

          <div className="flex gap-8">
            <div className="flex flex-col items-center">
              <h2 className="text-4xl font-bold text-blue-500">
                45<span className="text-xl">+</span>
              </h2>
              <p>Proyek Selesai</p>
            </div>

            <div className="flex flex-col items-center">
              <h2 className="text-4xl font-bold text-blue-500">
                4<span className="text-xl">+</span>
              </h2>
              <p>Tahun Pengalaman</p>
            </div>
          </div>
        </div>
      </div>

      {/* Tools Section */}
      <div className="tools mt-32">
        <h1 className="text-4xl font-bold mb-4 text-center text-blue-100">
          Tools Yang Digunakan
        </h1>

        <p className="w-full md:w-2/5 text-base leading-loose opacity-60 mx-auto text-center md:text-left">
          Berikut ini adalah beberapa tools yang sering saya gunakan dalam
          pengembangan proyek:
        </p>

        <div className="mt-6 grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-4 justify-items-center">
          {listTools.map((tool) => (
            <div key={tool.id} className="flex flex-col items-center p-2">
              <img
                src={tool.gambar}
                alt={tool.nama}
                className="w-14 p-2 bg-blue-900/60 rounded-md hover:bg-blue-800 transition"
                loading="lazy"
              />
              <span className="text-xs mt-2 font-medium">{tool.nama}</span>
              <p className="text-[11px] opacity-60">{tool.ket}</p>
              <span className="mt-2 text-[11px] bg-blue-800 px-2 py-0.5 rounded-full">
                {tool.dad}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Proyek Section */}
      <div className="proyek mt-32 py-10" id="proyek">
        <h1 className="text-center text-4xl font-bold text-blue-100">
          Proyek
        </h1>

        <div className="proyek-box mt-14 grid lg:grid-cols-3 sm:grid-cols-2 gap-8">
          {listProyek.map((proyek) => (
            <div
              key={proyek.id}
              className="bg-gradient-to-b from-blue-950 to-zinc-900 rounded-lg p-4 flex flex-col border border-blue-900/40"
            >
              <img
                src={proyek.gambar}
                alt={proyek.nama}
                className="w-full h-44 object-cover rounded-md"
                loading="lazy"
              />

              <h3 className="text-xl font-bold mt-4">{proyek.nama}</h3>
              <p className="text-sm opacity-60 mb-3">{proyek.desk}</p>

              <div className="flex flex-wrap gap-2 mb-4">
                {proyek.tools.map((tool, index) => (
                  <span
                    key={index}
                    className="bg-blue-800 px-2 py-0.5 rounded-full text-[11px]"
                  >
                    {tool}
                  </span>
                ))}
              </div>

              <a
                href="https://github.com/sipapasi1"
                target="_blank"
                rel="noopener"
                className="mt-auto bg-blue-700 text-center py-3 rounded-full hover:bg-blue-800 transition"
              >
                Lihat Hasil Proyek
              </a>
            </div>
          ))}
        </div>
      </div>

      {/* Kontak Section */}
      <div className="kontak mt-32 p-10" id="kontak">
        <h1 className="text-4xl font-bold text-center text-blue-100 mb-2">
          Kontak
        </h1>

        <form
          action="https://formsubmit.co/lannhzr@gmail.com"
          method="POST"
          className="max-w-2xl mx-auto bg-blue-950 p-10 rounded-md border border-blue-900/50"
          autoComplete="off"
        >
          <div className="flex flex-col gap-6">
            <input
              type="text"
              name="nama"
              placeholder="Nama Lengkap"
              className="border border-blue-700 bg-zinc-900 p-2 rounded-sm focus:ring-2 focus:ring-blue-500"
              required
            />

            <input
              type="email"
              name="email"
              placeholder="Email"
              className="border border-blue-700 bg-zinc-900 p-2 rounded-sm focus:ring-2 focus:ring-blue-500"
              required
            />

            <textarea
              name="pesan"
              rows="5"
              placeholder="Pesan Anda..."
              className="border border-blue-700 bg-zinc-900 p-2 rounded-md focus:ring-2 focus:ring-blue-500"
              required
            />

            <button
              type="submit"
              className="bg-blue-700 py-2 rounded-full hover:bg-blue-800 transition"
            >
              Kirim Pesan
            </button>
          </div>
        </form>
      </div>
    </>
  );
}

export default App;
