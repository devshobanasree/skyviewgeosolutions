'use client';

import { FloatingWhatsApp } from 'react-floating-whatsapp';

export default function FloatingWhatsappButton() {
  return (
    <div>
      <FloatingWhatsApp
        phoneNumber='7892469492'
        accountName='SkyViewGeoSolutions'
        onClick={() => console.log('Hello, World!')}
        onSubmit={() => console.log('Message sent!')}
        onClose={() => console.log('Widget closed!')}
        onLoopDone={() => console.log('Widget loop finished!')}
        onNotification={() => console.log('New message!')}
        avatar='https://placehold.co/400x400/png'
        statusMessage='Hello, how can we help you?'
        chatMessage='Hello, I would like to inquire about your services. Just send us a message now to get assistance.'
        placeholder='Type a message...'
        messageDelay={2}
        darkMode={false}
        // allowClickAway={true}
        allowEsc={true}
        className=''
        buttonClassName=''
        style={{}}
        buttonStyle={{}}
        // chatboxHeight={400}
        chatboxClassName=''
        chatboxStyle={{}}
        notification={true}
        notificationDelay={60}
        notificationSound={false}
        // notificationSoundSrc="https://www.soundjay.com/button/beep-07.wav"
        notificationLoop={2}
        notificationStyle={{}}
        notificationClassName=''
      />
    </div>
  );
}
