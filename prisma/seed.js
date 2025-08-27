const { PrismaClient } = require('@prisma/client')
const prisma = new PrismaClient()

async function main(){
  const adminEmail = process.env.ADMIN_EMAIL || 'sifatsid@gmail.com'
  await prisma.user.upsert({
    where: { email: adminEmail },
    update: { role: 'ADMIN', name: 'Jarin Ahmed' },
    create: { email: adminEmail, name: 'Jarin Ahmed', role: 'ADMIN' }
  })

  await prisma.post.createMany({
    data: [
      { title: 'The Secret to Writing Content That Both Google and Humans Love', slug: 'secret-to-writing-for-google-and-humans', content: 'Draft coming soon…', status: 'DRAFT' },
      { title: '5 On-Page SEO Fixes That Instantly Improve Rankings', slug: '5-on-page-seo-fixes', content: 'Draft coming soon…', status: 'DRAFT' },
      { title: 'Why Storytelling is the Future of SEO Content', slug: 'storytelling-future-of-seo', content: 'Draft coming soon…', status: 'DRAFT' }
    ]
  }).catch(()=>{})

  await prisma.project.createMany({
    data: [
      { title: 'Organic Traffic Growth for Herbivore Botanicals', slug: 'herbivore-botanicals-traffic-growth', client: 'Herbivore Botanicals', year: 2024, role: 'Content Strategy', summary: 'SEO strategy + on-page optimization; +65% organic traffic in 6 months.', content: 'Inspired by herbivorebotanicals.com; figures illustrative.' },
      { title: 'SEO-Focused Blog for TechWave Solutions', slug: 'techwave-blog-seo', client: 'TechWave Solutions', year: 2024, role: 'SEO Writing', summary: 'First-page rankings for competitive terms via semantic SEO.', content: 'Inspired by techwave.net; figures illustrative.' },
      { title: 'Website Copy Revamp for Twilly and Fig', slug: 'twilly-and-fig-copy-revamp', client: 'Twilly and Fig', year: 2023, role: 'Copywriting', summary: 'Reduced bounce 30% & increased consult requests.', content: 'Inspired by twillyandfig.com; figures illustrative.' }
    ]
  }).catch(()=>{})

  console.log('Seed complete for', adminEmail)
}
main().finally(()=>prisma.$disconnect())
