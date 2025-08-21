import Layout from '../components/Layout'
export default function Home(){ return (
  <Layout>
    <section className="grid md:grid-cols-2 gap-8 items-center">
      <div>
        <h1 className="text-4xl font-extrabold">دیدگر — پلتفرم خدماتی و آکادمی</h1>
        <p className="mt-4 text-gray-600">تطبیق هوشمند، پرداخت امانی، آکادمی تربیت تکنسین و داشبورد حرفه‌ای.</p>
        <div className="mt-6"><a href="/book" className="btn">درخواست سرویس</a></div>
      </div>
      <div className="card">داشبورد و تصویر محصول اینجا قرار می‌گیرد.</div>
    </section>
  </Layout>
) }
