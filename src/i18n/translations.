export const LANGUAGES = ['es', 'en', 'pt', 'fr', 'it'] as const;
export type Lang = (typeof LANGUAGES)[number];

export const LANGUAGE_NAMES: Record<Lang, string> = {
  es: 'Español',
  en: 'English',
  pt: 'Português',
  fr: 'Français',
  it: 'Italiano',
};

export const DOCUMENT_TYPES = [
  'dni',
  'passport',
  'driver_license',
  'credit_card',
  'student_id',
  'other',
  'birth_certificate',
  'health_card',
  'vehicle_registration',
  'work_badge',
  'military_card',
] as const;
export type DocumentType = (typeof DOCUMENT_TYPES)[number];

type Dict = {
  appName: string;
  welcomeTitle: string;
  welcomeSubtitle: string;
  emailLabel: string;
  emailPlaceholder: string;
  termsText: string;
  termsLinkLabel: string;
  termsRequired: string;
  invalidEmail: string;
  sendCode: string;
  sending: string;
  otpTitle: string;
  otpSubtitle: string;
  otpLabel: string;
  verifying: string;
  verify: string;
  resendCode: string;
  changeEmail: string;
  otpInvalid: string;
  otpSent: string;
  greeting: string;
  chooseAction: string;
  chooseActionHint: string;
  actionSearch: string;
  actionSearchDesc: string;
  actionReport: string;
  actionReportDesc: string;
  menu: string;
  menuLanguage: string;
  menuColor: string;
  menuSignOut: string;
  colorGreen: string;
  colorRed: string;
  colorGold: string;
  shareTitle: string;
  shareText: string;
  shareNative: string;
  shareCopied: string;
  back: string;
  next: string;
  cancel: string;
  close: string;
  loading: string;
  genericError: string;
  networkError: string;
  retry: string;
  docType: string;
  docTypes: Record<DocumentType, string>;
  reportTitle: string;
  reportStepType: string;
  reportStepPhoto: string;
  reportStepLocation: string;
  reportStepReview: string;
  photoHint: string;
  cameraDenied: string;
  cameraUnsupported: string;
  cameraPermissionTitle: string;
  cameraPermissionText: string;
  cameraAllow: string;
  capture: string;
  retake: string;
  switchCamera: string;
  photoReady: string;
  photoBlocked: string;
  locationTitle: string;
  locationHint: string;
  addressSearch: string;
  addressSearchButton: string;
  addressNotFound: string;
  pinPlaced: string;
  myLocation: string;
  pinMissing: string;
  locationDenied: string;
  pickPlaceHint: string;
  descriptionLabel: string;
  descriptionHint: string;
  submitReport: string;
  submitting: string;
  reportSuccessTitle: string;
  reportSuccessText: string;
  uploadError: string;
  reviewTitle: string;
  reviewLocation: string;
  searchNoticeTitle: string;
  searchNoticeText: string;
  searchNoticeAccept: string;
  searchFormTitle: string;
  selfieTitle: string;
  selfieHint: string;
  adLabel: string;
  adWait: string;
  adSkipIn: string;
  searching: string;
  noMatchTitle: string;
  noMatchText: string;
  matchTitle: string;
  matchText: string;
  blurredNote: string;
  payNow: string;
  paying: string;
  paymentPending: string;
  paymentCancelled: string;
  paymentChecking: string;
  paymentFailed: string;
  revealTitle: string;
  revealText: string;
  revealEmailSent: string;
  revealEmailFailed: string;
  openInMaps: string;
  ownReportNotice: string;
  searchErrorGeneric: string;
  searchAgain: string;
  amountLabel: string;
  noOpenReports: string;
  menuRemoveAds: string;
  menuRemoveAdsHint: string;
  menuAdsRemoved: string;
  reportStepDetails: string;
  holderNameLabel: string;
  holderNamePlaceholder: string;
  documentNumberLabel: string;
  documentNumberPlaceholder: string;
  detailsHint: string;
  searchConfirmTitle: string;
  searchConfirmText: string;
  modifyData: string;
  continueLabel: string;
  selfieGuideTitle: string;
  selfieGuide1: string;
  selfieGuide2: string;
  selfieGuide3: string;
};

const es: Dict = {
  appName: 'Documentos Perdidos',
  welcomeTitle: 'Bienvenido',
  welcomeSubtitle: 'Recupera o devuelve documentos extraviados con total seguridad.',
  emailLabel: 'Correo electrónico',
  emailPlaceholder: 'tu@correo.com',
  termsText: 'Acepto los {terms} y la Política de Privacidad.',
  termsLinkLabel: 'Términos y Condiciones',
  termsRequired: 'Debes aceptar los Términos y Condiciones para continuar.',
  invalidEmail: 'Ingresa un correo electrónico válido.',
  sendCode: 'Enviar código',
  sending: 'Enviando...',
  otpTitle: 'Revisa tu correo',
  otpSubtitle: 'Enviamos un código de 8 dígitos a {email}.',
  otpLabel: 'Código de verificación',
  verifying: 'Verificando...',
  verify: 'Verificar',
  resendCode: 'Reenviar código',
  changeEmail: 'Usar otro correo',
  otpInvalid: 'El código no es válido o venció. Pide uno nuevo.',
  otpSent: 'Código enviado. Revisa tu bandeja de entrada y spam.',
  greeting: 'Hola, {name}',
  chooseAction: 'Elige una acción',
  chooseActionHint: 'Debes elegir una sola opción para continuar.',
  actionSearch: 'BUSCAR',
  actionSearchDesc: 'Busco un documento que perdí.',
  actionReport: 'REPORTAR',
  actionReportDesc: 'Encontré un documento y quiero devolverlo.',
  menu: 'Menú',
  menuLanguage: 'Idioma',
  menuColor: 'Cambiar color',
  menuSignOut: 'Cerrar sesión',
  colorGreen: 'Verde Neón',
  colorRed: 'Rojo Espectral',
  colorGold: 'Oro Cyber',
  shareTitle: 'Compartir la app',
  shareText: 'Encuentra o devuelve documentos perdidos con Documentos Perdidos.',
  shareNative: 'Compartir',
  shareCopied: 'Enlace copiado',
  back: 'Atrás',
  next: 'Siguiente',
  cancel: 'Cancelar',
  close: 'Cerrar',
  loading: 'Cargando...',
  genericError: 'Algo salió mal. Inténtalo de nuevo.',
  networkError: 'No hay conexión. Revisa tu internet.',
  retry: 'Reintentar',
  docType: 'Tipo de documento',
  docTypes: {
    dni: 'DNI / Cédula de identidad',
    passport: 'Pasaporte',
    driver_license: 'Licencia de conducir',
    credit_card: 'Tarjeta bancaria',
    student_id: 'Credencial de estudiante',
    birth_certificate: 'Acta de nacimiento',
    health_card: 'Tarjeta de salud o seguro',
    vehicle_registration: 'Tarjeta de circulación',
    work_badge: 'Credencial de trabajo',
    military_card: 'Cartilla militar',
    other: 'Otro documento',
  },
  reportTitle: 'Reportar documento',
  reportStepType: 'Tipo',
  reportStepPhoto: 'Foto',
  reportStepLocation: 'Ubicación',
  reportStepReview: 'Confirmar',
  photoHint: 'Encuadra la parte frontal del documento y toma una foto nítida.',
  cameraDenied: 'Necesitamos acceso a la cámara para continuar. Actívalo en la configuración de tu navegador.',
  cameraUnsupported: 'Tu navegador no permite usar la cámara en esta página.',
  cameraPermissionTitle: 'Activa tu cámara',
  cameraPermissionText: 'Usaremos la cámara solo para tomar la foto que necesitamos. Nada se guarda hasta que tú lo confirmes.',
  cameraAllow: 'Permitir cámara',
  capture: 'Tomar foto',
  retake: 'Tomar otra',
  switchCamera: 'Cambiar cámara',
  photoReady: 'Foto capturada',
  photoBlocked: 'Solo se aceptan fotos tomadas con la cámara en este momento.',
  locationTitle: 'Dónde dejaste el documento',
  locationHint: 'Busca una dirección o toca el mapa para colocar el pin exacto.',
  addressSearch: 'Escribe una dirección o lugar',
  addressSearchButton: 'Buscar',
  addressNotFound: 'No encontramos esa dirección. Prueba con otra o toca el mapa.',
  pinPlaced: 'Pin colocado',
  myLocation: 'Mi ubicación',
  pinMissing: 'Coloca el pin en el mapa para continuar.',
  locationDenied: 'No pudimos obtener tu ubicación. Revisa el permiso de ubicación de tu navegador.',
  pickPlaceHint: 'Toca uno de los pines del mapa para elegir el lugar.',
  descriptionLabel: 'Descripción (recomendado)',
  descriptionHint: 'Ej.: Dejado en la mesa de entrada de la comisaría, recepción del hotel (ej. Hotel Central) o caja principal.',
  submitReport: 'Publicar reporte',
  submitting: 'Publicando...',
  reportSuccessTitle: 'Reporte publicado',
  reportSuccessText: 'Gracias por ayudar. Si alguien encuentra coincidencia, te enviaremos un correo.',
  uploadError: 'No pudimos subir la foto. Inténtalo otra vez.',
  reviewTitle: 'Revisa antes de publicar',
  reviewLocation: 'Pin en el mapa',
  searchNoticeTitle: 'Antes de continuar',
  searchNoticeText:
    'Al haber coincidencia (match), se desbloquearán los anuncios y tendrás de forma permanente la ubicación exacta y la foto nítida.',
  searchNoticeAccept: 'Entendido, continuar',
  searchFormTitle: 'Datos del documento perdido',
  selfieTitle: 'Selfie de seguridad',
  selfieHint: 'Mira a la cámara frontal para verificar que eres tú.',
  adLabel: 'Publicidad patrocinada',
  adWait: 'Buscando en {seconds} s...',
  adSkipIn: 'Continuar en {seconds} s',
  searching: 'Buscando coincidencia...',
  noMatchTitle: 'Sin coincidencias por ahora',
  noMatchText: 'Guardamos tu búsqueda. Si alguien reporta el documento, te avisaremos.',
  matchTitle: '¡Encontramos una coincidencia!',
  matchText: 'Así se ve la foto del documento. Para revelar la ubicación exacta, realiza el pago.',
  blurredNote: 'Foto difuminada para proteger la privacidad.',
  payNow: 'Pagar {amount}',
  paying: 'Preparando pago...',
  paymentPending: 'Tu pago aún se está procesando. Vuelve a comprobarlo en unos minutos.',
  paymentCancelled: 'El pago no se completó. Puedes intentarlo de nuevo.',
  paymentChecking: 'Verificando tu pago...',
  paymentFailed: 'No pudimos confirmar el pago.',
  revealTitle: 'Ubicación revelada',
  revealText: 'El documento fue dejado en este punto del mapa.',
  revealEmailSent: 'Te enviamos un correo con el acceso directo a la ubicación.',
  revealEmailFailed: 'No pudimos enviar el correo, pero la ubicación queda visible aquí.',
  openInMaps: 'Abrir en Google Maps',
  ownReportNotice: 'Estás buscando un documento registrado en tu propio reporte. Puedes continuar con la búsqueda o ingresar nuevos datos si lo deseas.',
  searchErrorGeneric: 'No pudimos completar la búsqueda. Inténtalo de nuevo.',
  searchAgain: 'Nueva búsqueda',
  amountLabel: 'Monto',
  noOpenReports: 'Aún no hay reportes activos.',
  menuRemoveAds: 'Quitar anuncios',
  menuRemoveAdsHint: 'Navega sin anuncios con un pago único de 1.40 USD.',
  menuAdsRemoved: 'Anuncios desactivados',
  reportStepDetails: 'Datos del documento',
  holderNameLabel: 'Nombre completo que aparece en el documento',
  holderNamePlaceholder: 'Ej. Juan Pablo Pérez García',
  documentNumberLabel: 'Número de documento',
  documentNumberPlaceholder: 'Ej. 12345678',
  detailsHint: 'Escribe los datos tal como aparecen en el documento. Solo se usan para encontrar coincidencias.',
  searchConfirmTitle: 'Verifica si los datos están correctos',
  searchConfirmText: 'Revisa el nombre y el número antes de continuar. Si algo no coincide, modifícalo.',
  modifyData: 'Modificar',
  continueLabel: 'Continuar',
  selfieGuideTitle: 'Cómo tomar tu selfie',
  selfieGuide1: 'Mira de frente y centra tu rostro en el óvalo.',
  selfieGuide2: 'Busca buena luz y evita lentes oscuros, gorras o cubrebocas.',
  selfieGuide3: 'Mantente quieto y espera a que la imagen se vea nítida.',
};

const en: Dict = {
  ...es,
  welcomeTitle: 'Welcome',
  welcomeSubtitle: 'Recover or return lost documents with complete security.',
  emailLabel: 'Email address',
  emailPlaceholder: 'you@email.com',
  termsText: 'I accept the {terms} and the Privacy Policy.',
  termsLinkLabel: 'Terms and Conditions',
  termsRequired: 'You must accept the Terms and Conditions to continue.',
  invalidEmail: 'Enter a valid email address.',
  sendCode: 'Send code',
  sending: 'Sending...',
  otpTitle: 'Check your email',
  otpSubtitle: 'We sent an 8-digit code to {email}.',
  otpLabel: 'Verification code',
  verifying: 'Verifying...',
  verify: 'Verify',
  resendCode: 'Resend code',
  changeEmail: 'Use another email',
  otpInvalid: 'The code is invalid or has expired. Request a new one.',
  otpSent: 'Code sent. Check your inbox and spam folder.',
  greeting: 'Hello, {name}',
  chooseAction: 'Choose an action',
  chooseActionHint: 'You must choose one option to continue.',
  actionSearch: 'SEARCH',
  actionSearchDesc: 'I am looking for a document I lost.',
  actionReport: 'REPORT',
  actionReportDesc: 'I found a document and want to return it.',
  menu: 'Menu',
  menuLanguage: 'Language',
  menuColor: 'Change color',
  menuSignOut: 'Sign out',
  colorGreen: 'Neon Green',
  colorRed: 'Spectral Red',
  colorGold: 'Cyber Gold',
  shareTitle: 'Share the app',
  shareText: 'Find or return lost documents with Documentos Perdidos.',
  shareNative: 'Share',
  shareCopied: 'Link copied',
  back: 'Back',
  next: 'Next',
  cancel: 'Cancel',
  close: 'Close',
  loading: 'Loading...',
  genericError: 'Something went wrong. Please try again.',
  networkError: 'No connection. Check your internet.',
  retry: 'Retry',
  docType: 'Document type',
  docTypes: {
    dni: 'National ID',
    passport: 'Passport',
    driver_license: 'Driver license',
    credit_card: 'Bank card',
    student_id: 'Student ID',
    birth_certificate: 'Birth certificate',
    health_card: 'Health card or insurance',
    vehicle_registration: 'Vehicle registration',
    work_badge: 'Work badge',
    military_card: 'Military card',
    other: 'Other document',
  },
  reportTitle: 'Report a document',
  reportStepType: 'Type',
  reportStepPhoto: 'Photo',
  reportStepLocation: 'Location',
  reportStepReview: 'Confirm',
  photoHint: 'Frame the front of the document and take a sharp photo.',
  cameraDenied: 'We need camera access to continue. Enable it in your browser settings.',
  cameraUnsupported: 'Your browser does not allow camera access on this page.',
  cameraPermissionTitle: 'Turn on your camera',
  cameraPermissionText: 'We only use the camera to take the photo we need. Nothing is saved until you confirm it.',
  cameraAllow: 'Allow camera',
  capture: 'Take photo',
  retake: 'Retake',
  switchCamera: 'Switch camera',
  photoReady: 'Photo captured',
  photoBlocked: 'Only photos taken with the camera are accepted right now.',
  locationTitle: 'Where you left the document',
  locationHint: 'Search for an address or tap the map to place the exact pin.',
  addressSearch: 'Type an address or place',
  addressSearchButton: 'Search',
  addressNotFound: 'We could not find that address. Try another or tap the map.',
  pinPlaced: 'Pin placed',
  myLocation: 'My location',
  pinMissing: 'Place the pin on the map to continue.',
  locationDenied: 'We could not get your location. Check your browser location permission.',
  pickPlaceHint: 'Tap one of the pins on the map to choose the place.',
  descriptionLabel: 'Description (recommended)',
  descriptionHint: 'E.g.: Found near the bus stop, inside a blue backpack.',
  submitReport: 'Publish report',
  submitting: 'Publishing...',
  reportSuccessTitle: 'Report published',
  reportSuccessText: 'Thank you for helping. If someone finds a match, we will email you.',
  uploadError: 'We could not upload the photo. Please try again.',
  reviewTitle: 'Review before publishing',
  reviewLocation: 'Map pin',
  searchNoticeTitle: 'Before you continue',
  searchNoticeText:
    'When there is a match, ads will be unlocked and you will permanently receive the exact location and the clear photo.',
  searchNoticeAccept: 'Got it, continue',
  searchFormTitle: 'Lost document details',
  selfieTitle: 'Security selfie',
  selfieHint: 'Look at the front camera so we can verify it is you.',
  adLabel: 'Sponsored advertisement',
  adWait: 'Searching in {seconds} s...',
  adSkipIn: 'Continue in {seconds} s',
  searching: 'Searching for matches...',
  noMatchTitle: 'No matches for now',
  noMatchText: 'We saved your search. If someone reports the document, we will let you know.',
  matchTitle: 'We found a match!',
  matchText: 'This is the document photo. To reveal the exact location, complete the payment.',
  blurredNote: 'Blurred photo to protect privacy.',
  payNow: 'Pay {amount}',
  paying: 'Preparing payment...',
  paymentPending: 'Your payment is still processing. Check again in a few minutes.',
  paymentCancelled: 'The payment was not completed. You can try again.',
  paymentChecking: 'Verifying your payment...',
  paymentFailed: 'We could not confirm the payment.',
  revealTitle: 'Location revealed',
  revealText: 'The document was left at this point on the map.',
  revealEmailSent: 'We emailed you a direct link to the location.',
  revealEmailFailed: 'We could not send the email, but the location stays visible here.',
  openInMaps: 'Open in Google Maps',
  ownReportNotice: 'You are searching for a document registered in your own report. You can continue with the search or enter new details if you wish.',
  searchErrorGeneric: 'We could not complete the search. Please try again.',
  searchAgain: 'New search',
  amountLabel: 'Amount',
  noOpenReports: 'There are no active reports yet.',
  menuRemoveAds: 'Remove ads',
  menuRemoveAdsHint: 'Browse without ads with a one-time payment of 1.40 USD.',
  menuAdsRemoved: 'Ads removed',
  reportStepDetails: 'Document details',
  holderNameLabel: 'Full name as printed on the document',
  holderNamePlaceholder: 'e.g. John Paul Smith',
  documentNumberLabel: 'Document number',
  documentNumberPlaceholder: 'e.g. 12345678',
  detailsHint: 'Type the details exactly as they appear on the document. They are only used to find matches.',
  searchConfirmTitle: 'Check that the details are correct',
  searchConfirmText: 'Review the name and number before continuing. If anything does not match, change it.',
  modifyData: 'Edit',
  continueLabel: 'Continue',
  selfieGuideTitle: 'How to take your selfie',
  selfieGuide1: 'Look straight ahead and center your face in the oval.',
  selfieGuide2: 'Use good light and avoid dark glasses, caps or face masks.',
  selfieGuide3: 'Hold still and wait until the image looks sharp.',
};

const pt: Dict = {
  ...es,
  welcomeTitle: 'Bem-vindo',
  welcomeSubtitle: 'Recupere ou devolva documentos perdidos com total segurança.',
  emailLabel: 'E-mail',
  emailPlaceholder: 'voce@email.com',
  termsText: 'Aceito os {terms} e a Política de Privacidade.',
  termsLinkLabel: 'Termos e Condições',
  termsRequired: 'Você precisa aceitar os Termos e Condições para continuar.',
  invalidEmail: 'Digite um e-mail válido.',
  sendCode: 'Enviar código',
  sending: 'Enviando...',
  otpTitle: 'Verifique seu e-mail',
  otpSubtitle: 'Enviamos um código de 8 dígitos para {email}.',
  otpLabel: 'Código de verificação',
  verifying: 'Verificando...',
  verify: 'Verificar',
  resendCode: 'Reenviar código',
  changeEmail: 'Usar outro e-mail',
  otpInvalid: 'O código é inválido ou expirou. Peça um novo.',
  otpSent: 'Código enviado. Confira sua caixa de entrada e o spam.',
  greeting: 'Olá, {name}',
  chooseAction: 'Escolha uma ação',
  chooseActionHint: 'Você deve escolher uma opção para continuar.',
  actionSearch: 'BUSCAR',
  actionSearchDesc: 'Procuro um documento que perdi.',
  actionReport: 'REPORTAR',
  actionReportDesc: 'Encontrei um documento e quero devolvê-lo.',
  menu: 'Menu',
  menuLanguage: 'Idioma',
  menuColor: 'Trocar cor',
  menuSignOut: 'Sair',
  colorGreen: 'Verde Neon',
  colorRed: 'Vermelho Espectral',
  colorGold: 'Ouro Cyber',
  shareTitle: 'Compartilhar o app',
  shareText: 'Encontre ou devolva documentos perdidos com Documentos Perdidos.',
  shareNative: 'Compartilhar',
  shareCopied: 'Link copiado',
  back: 'Voltar',
  next: 'Próximo',
  cancel: 'Cancelar',
  close: 'Fechar',
  loading: 'Carregando...',
  genericError: 'Algo deu errado. Tente novamente.',
  networkError: 'Sem conexão. Verifique sua internet.',
  retry: 'Tentar novamente',
  docType: 'Tipo de documento',
  docTypes: {
    dni: 'RG / Documento nacional',
    passport: 'Passaporte',
    driver_license: 'Carteira de motorista',
    credit_card: 'Cartão bancário',
    student_id: 'Carteira de estudante',
    birth_certificate: 'Certidão de nascimento',
    health_card: 'Cartão de saúde ou plano',
    vehicle_registration: 'Certificado de registro do veículo',
    work_badge: 'Crachá de trabalho',
    military_card: 'Certificado de reservista',
    other: 'Outro documento',
  },
  reportTitle: 'Reportar documento',
  reportStepTyp