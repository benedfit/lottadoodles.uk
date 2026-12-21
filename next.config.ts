import config from '@newhighsco/press-start/config'
import { NextConfig } from 'next'

const nextConfig: NextConfig = {
  redirects: () => [
    {
      source: '/college/:slug*',
      destination:
        'https://charlotte8539.wixsite.com/charlotteeanimation/:slug*',
      permanent: true
    },
    {
      source: '/commissions',
      destination: 'https://vgen.co/lottadoodles',
      permanent: true
    },
    {
      source: '/portfolio',
      destination: 'https://vgen.co/lottadoodles/portfolio',
      permanent: true
    }
  ]
}

export default config(nextConfig)
