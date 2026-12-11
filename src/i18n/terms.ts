import type { Lang } from '@/i18n/translations';

export interface TermsSection {
  title: string;
  body: string;
}

export interface TermsContent {
  title: string;
  sections: TermsSection[];
  close: string;
}

export const TERMS: Record<Lang, TermsContent> = {
  es: {
    title: 'Términos y Condiciones',
    close: 'Cerrar',
    sections: [
      {
        title: '1. Funcionamiento general y propósito',
        body: 'Documentos Perdidos es una plataforma diseñada para conectar de forma segura a personas que han perdido sus documentos con quienes los han encontrado.',
      },
      {
        title: '2. Privacidad y seguridad en la nube',
        body: 'Todos los datos que ingresas se almacenan de forma estrictamente confidencial en una nube segura, protegida con cifrado. Tu información personal nunca es compartida, alquilada ni vendida a terceros.',
      },
      {
        title: '3. Anuncios y opción de remoción',
        body: 'La plataforma ofrece acceso básico con anuncios. En cualquier momento puedes optar por quitar la publicidad de forma permanente mediante un pago único de 1.40 USD a través de la pasarela de pago segura de la app.',
      },
      {
        title: '4. Tarifa de liberación de ubicación por coincidencia (match)',
        body: 'Si el sistema detecta una coincidencia entre un documento reportado y una búsqueda, la aplicación notificará a las partes. Para liberar los datos de contacto y la ubicación exacta del documento o de la persona, se deberá pagar una tarifa de servicio de 1.40 USD a través de la pasarela de pago. Una vez confirmado el pago, el sistema otorgará automáticamente la ubicación y los datos necesarios para concretar la devolución.',
      },
      {
        title: '5. Aceptación y registro',
        body: 'Al ingresar tu correo electrónico y marcar la casilla de aceptación, aceptas estos términos y puedes continuar con el uso normal de la aplicación.',
      },
    ],
  },
  en: {
    title: 'Terms and Conditions',
    close: 'Close',
    sections: [
      {
        title: '1. General operation and purpose',
        body: 'Documentos Perdidos is a platform designed to securely connect people who have lost their documents with those who have found them.',
      },
      {
        title: '2. Privacy and cloud security',
        body: 'All the data you enter is stored in strict confidence in a secure, encrypted cloud. Your personal information is never shared, rented or sold to third parties.',
      },
      {
        title: '3. Ads and removal option',
        body: 'The platform offers basic access with ads. At any time you may choose to remove advertising permanently with a one-time payment of USD 1.40 through the app’s secure payment gateway.',
      },
      {
        title: '4. Location release fee for a match',
        body: 'If the system detects a match between a reported document and a search, the app will notify the parties. To release the contact details and the exact location of the document or person, a service fee of USD 1.40 must be paid through the payment gateway. Once payment is confirmed, the system will automatically grant the location and the details needed to arrange the return.',
      },
      {
        title: '5. Acceptance and registration',
        body: 'By entering your email address and checking the acceptance box, you accept these terms and may continue using the app normally.',
      },
    ],
  },
  pt: {
    title: 'Termos e Condições',
    close: 'Fechar',
    sections: [
      {
        title: '1. Funcionamento geral e finalidade',
        body: 'Documentos Perdidos é uma plataforma criada para conectar com segurança pessoas que perderam seus documentos àquelas que os encontraram.',
      },
      {
        title: '2. Privacidade e segurança na nuvem',
        body: 'Todos os dados informados são armazenados de forma estritamente confidencial em uma nuvem segura, com criptografia. Suas informações pessoais nunca são compartilhadas, alugadas ou vendidas a terceiros.',
      },
      {
        title: '3. Anúncios e opção de remoção',
        body: 'A plataforma oferece acesso básico com anúncios. A qualquer momento, você pode optar por remover a publicidade de forma permanente com um pagamento único de USD 1,40 pelo gateway de pagamento seguro do aplicativo.',
      },
      {
        title: '4. Taxa de liberação da localização por correspondência (match)',
        body: 'Se o sistema detectar uma correspondência entre um documento reportado e uma busca, o aplicativo notificará as partes. Para liberar os dados de contato e a localização exata do documento ou da pessoa, será cobrada uma taxa de serviço de USD 1,40 pelo gateway de pagamento. Após a confirmação do pagamento, o sistema concederá automaticamente a localização e os dados necessários para combinar a devolução.',
      },
      {
        title: '5. Aceitação e cadastro',
        body: 'Ao informar seu e-mail e marcar a caixa de aceitação, você aceita estes termos e pode continuar usando o aplicativo normalmente.',
      },
    ],
  },
  fr: {
    title: 'Conditions générales',
    close: 'Fermer',
    sections: [
      {
        title: '1. Fonctionnement général et objectif',
        body: 'Documentos Perdidos est une plateforme conçue pour mettre en relation, en toute sécurité, les personnes ayant perdu leurs documents et celles qui les ont trouvés.',
      },
      {
        title: '2. Confidentialité et sécurité dans le cloud',
        body: 'Toutes les données saisies sont conservées de manière strictement confidentielle dans un cloud sécurisé et chiffré. Vos informations personnelles ne sont jamais partagées, louées ni vendues à des tiers.',
      },
      {
        title: '3. Publicités et option de suppression',
        body: 'La plateforme propose un accès de base avec publicités. Vous pouvez à tout moment choisir de supprimer définitivement la publicité moyennant un paiement unique de 1,40 USD via la passerelle de paiement sécurisée de l’application.',
      },
      {
        title: '4. Frais de libération de la localisation en cas de correspondance (match)',
        body: 'Si le système détecte une correspondance entre un document signalé et une recherche, l’application en informera les parties. Pour libérer les coordonnées et la localisation exacte du document ou de la personne, des frais de service de 1,40 USD devront être réglés via la passerelle de paiement. Une fois le paiement confirmé, le système accordera automatiquement la localisation et les informations nécessaires pour organiser la restitution.',
      },
      {
        title: '5. Acceptation et inscription',
        body: 'En saisissant votre adresse e-mail et en cochant la case d’acceptation, vous acceptez ces conditions et pouvez poursuivre l’utilisation normale de l’application.',
      },
    ],
  },
  it: {
    title: 'Termini e Condizioni',
    close: 'Chiudi',
    sections: [
      {
        title: '1. Funzionamento generale e scopo',
        body: 'Documentos Perdidos è una piattaforma progettata per mettere in contatto in modo sicuro le persone che hanno smarrito i propri documenti con quelle che li hanno trovati.',
      },
      {
        title: '2. Privacy e sicurezza nel cloud',
        body: 'Tutti i dati inseriti sono conservati in modo strettamente riservato in un cloud sicuro e cifrato. Le tue informazioni personali non vengono mai condivise, affittate o vendute a terzi.',
      },
      {
        title: '3. Pubblicità e opzione di rimozione',
        body: 'La piattaforma offre un accesso di base con pubblicità. In qualsiasi momento puoi scegliere di rimuovere la pubblicità in modo permanente con un pagamento unico di 1,40 USD tramite il gateway di pagamento sicuro dell’app.',
      },
      {
        title: '4. Tariffa di sblocco della posizione per corrispondenza (match)',
        body: 'Se il sistema rileva una corrispondenza tra un documento segnalato e una ricerca, l’app ne darà notifica alle parti. Per sbloccare i dati di contatto e la posizione esatta del documento o della persona, è necessario pagare una tariffa di servizio di 1,40 USD tramite il gateway di pagamento. Una volta confermato il pagamento, il sistema concederà automaticamente la posizione e i dati necessari per organizzare la restituzione.',
      },
      {
        title: '5. Accettazione e registrazione',
        body: 'Inserendo il tuo indirizzo email e spuntando la casella di accettazione, accetti questi termini e puoi proseguire con l’uso normale dell’app.',
      },
    ],
  },
};