import config from '@/tailwind.config';
import {
  Body,
  Button,
  Container,
  Head,
  Hr,
  Html,
  Img,
  Link,
  Preview,
  Section,
  Tailwind,
  Text,
} from '@react-email/components';

const baseUrl = process.env.NEXT_SERVER_URL;

type WelcomeMailProps = {
  fullName: string;
  email: string;
  getStartedUrl: string;
};

WelcomeMail.PreviewProps = {
  fullName: 'Abhijit',
  email: 'skyviewgeosolutions@gmail.com',
  getStartedUrl: 'https://www.skyviewgeosolutions.com/',
} as WelcomeMailProps;

export default function WelcomeMail({
  fullName,
  email,
  getStartedUrl,
}: WelcomeMailProps) {
  return (
    <Html>
      <Head />
      <Preview>Welcome to Skyview GeoSolutions!</Preview>
      <Tailwind config={config}>
        <Body>
          <Container className='border border-solid border-[#eaeaea] rounded my-[40px] mx-auto p-[20px] max-w-[576px]'>
            <Section className='aspect-[30/9]'>
              <Img
                src={`${baseUrl}/logo-1.jpg`}
                width='200'
                height='80'
                alt='Skyview GeoSolutions'
                className='object-top object-cover w-full h-full'
              />
            </Section>

            <Section className='mt-[32px]'>
              <Text className='text-base font-sans'>
                Hi, <strong>{fullName}</strong>, Welcome to,
              </Text>
              <span className={'font-sans text-xs'}>{email}</span>
              <Text className={'text-xl font-sans font-bold'}>
                Skyview GeoSolutions!
              </Text>
              <Text className={'text-sm font-sans font-medium'}>
                We are excited to have you on board and look forward to helping
                you grow your business. Skyview GeoSolutions is a platform that
                helps you to manage your business and grow your business. We
                provide you with the tools and resources you need to succeed.
              </Text>
            </Section>
            <Hr className='border border-solid border-[#eaeaea] my-[26px] mx-0 w-full' />
            <Section className='text-center mt-[32px] mb-[32px]'>
              <Button
                className='bg-secondary-800 rounded text-white text-[12px] font-semibold no-underline text-center px-5 py-3 font-sans'
                href={getStartedUrl}>
                Get started
              </Button>
            </Section>

            <Section>
              <Text className='font-sans'>
                Best,
                <br />
                The <strong>SkyviewGeoSolutions</strong> Team.
              </Text>
            </Section>

            <Hr className='border border-solid border-[#eaeaea] my-[26px] mx-0 w-full' />
            {/* <Text className='text-[#666666] text-[12px] leading-[24px] font-sans'>
              This invitation was intended for{' '}
              <span className='text-black'>{'username'}</span>. This invite was
              sent from <span className='text-black'>{'inviteFromIp'}</span>{' '}
              located in{' '}
              <span className='text-black'>{'inviteFromLocation'}</span>.
              <br />
              If you have any questions, please contact us at{' '}
              <Link href='mailto: [email protected]'> [email protected]</Link>.
            </Text> */}
            <Text className='text-[#666666] text-[12px] leading-[24px] font-sans'>
              If you have any questions, please contact us at{' '}
              <Link href={`mailto:skyviewgeosolutions@gmail.com`}>
                skyviewgeosolutions@gmail.com
              </Link>
              .
            </Text>
            <Text className={'font-sans text-center text-xs text-black'}>
              <Link
                href='https://www.skyviewgeosolutions.com/'
                className={'text-black'}>
                Skyview GeoSolutions&rarr;
              </Link>
            </Text>
          </Container>
        </Body>
      </Tailwind>
    </Html>
  );
}
