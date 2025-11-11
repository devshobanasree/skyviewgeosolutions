/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    dangerouslyAllowSVG: true,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**',
        pathname: '/**',
        port: '',
      },
    ],
  },
};

export default nextConfig;

// https://i2.ppvise.site/gimg/08248cadce.jpg

// https://www.satlab.com.se/wp-content/uploads/2023/05/Power-Lines-Planning.png

// https://astrogeoservice.com/wp-content/uploads/2021/12/laserscan-e.jpg

// https://swiperjs.com/demos/images/nature-5.jpg

// https://vmapstech.com/wp-content/uploads/2020/06/G1.jpg

// https://demo.moxcreative.com/constructoor/wp-content/uploads/sites/59/2021/08/construction-concept-of-engineer-and-architect-working-at-construction-site.jpg

// https://randomuser.me/api/portraits/men/75.jpg

// https://tailwindui.com/img/logos/mark.svg?color=indigo&shade=500

// https://images.unsplash.com/photo-1576767798376-c6c5221cd9ec?q=80&w=1780&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D
