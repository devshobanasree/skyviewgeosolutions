import { Container, Text } from '@react-email/components';

export default function MailInformation() {
  return (
    <Container>
      <Text>
        If you have any questions, please contact us at{' '}
        <a href='mailto: [email protected]'> [email protected]</a>.
      </Text>
    </Container>
  );
}
