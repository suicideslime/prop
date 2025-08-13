import admin from 'firebase-admin';
import serviceAccount  from './service-account.json' 

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount as object),
});

export default admin;
