// En production, nous enregistrons un service worker pour servir les assets depuis le cache local.

const isLocalhost = Boolean(
    window.location.hostname === 'localhost' ||
      // [::1] est l'adresse IPv6 localhost.
      window.location.hostname === '[::1]' ||
      // 127.0.0.0/8 est considéré comme localhost pour IPv4.
      window.location.hostname.match(
        /^127(?:\.(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)){3}$/
      )
  );
  
  export function register(config) {
    if (process.env.NODE_ENV === 'production' && 'serviceWorker' in navigator) {
      // Le constructeur d'URL est disponible dans tous les navigateurs qui supportent SW.
      const publicUrl = new URL(process.env.PUBLIC_URL, window.location.href);
      if (publicUrl.origin !== window.location.origin) {
        // Notre service worker ne fonctionnera pas si PUBLIC_URL est sur une origine différente
        // de celle sur laquelle notre page est servie. Cela peut se produire si un CDN est utilisé
        // pour servir des assets ; voir https://github.com/facebook/create-react-app/issues/2374
        return;
      }
  
      window.addEventListener('load', () => {
        const swUrl = `${process.env.PUBLIC_URL}/service-worker.js`;
  
        if (isLocalhost) {
          // Cela fonctionne sur localhost. Vérifions si un service worker existe encore ou non.
          checkValidServiceWorker(swUrl, config);
  
          // Ajoutez quelques journaux supplémentaires à localhost, pointant les développeurs vers
          // la documentation sur le service worker/PWA.
          navigator.serviceWorker.ready.then(() => {
            console.log(
              'Cette application web est servie par le cache en premier par un service worker. ' +
                'Pour en savoir plus, visitez https://cra.link/PWA'
            );
          });
        } else {
          // Ce n'est pas localhost. Enregistrez simplement le service worker
          registerValidSW(swUrl, config);
        }
      });
    }
  }
  
  function registerValidSW(swUrl, config) {
    navigator.serviceWorker
      .register(swUrl)
      .then(registration => {
        registration.onupdatefound = () => {
          const installingWorker = registration.installing;
          if (installingWorker == null) {
            return;
          }
          installingWorker.onstatechange = () => {
            if (installingWorker.state === 'installed') {
              if (navigator.serviceWorker.controller) {
                // À ce stade, le contenu précache mis à jour a été récupéré,
                // mais l'ancien service worker servira toujours l'ancien contenu
                // jusqu'à ce que toutes les fenêtres de l'application soient fermées.
                console.log(
                  'Du nouveau contenu est disponible et sera utilisé lorsque ' +
                    'toutes les fenêtres de cette page seront fermées. Voir https://cra.link/PWA.'
                );
  
                // Exécutez le callback
                if (config && config.onUpdate) {
                  config.onUpdate(registration);
                }
              } else {
                // À ce stade, tout le contenu précache est disponible.
                // C'est le moment idéal pour afficher un message
                // "Le contenu est mis en cache pour une utilisation hors ligne".
                console.log('Le contenu est mis en cache pour une utilisation hors ligne.');
  
                // Exécutez le callback
                if (config && config.onSuccess) {
                  config.onSuccess(registration);
                }
              }
            }
          };
        };
      })
      .catch(error => {
        console.error('Erreur lors de l\'enregistrement du service worker:', error);
      });
  }
  
  function checkValidServiceWorker(swUrl, config) {
    // Vérifiez si le service worker peut être trouvé. S'il ne peut pas être trouvé, rechargez la page.
    fetch(swUrl, {
      headers: { 'Service-Worker': 'script' },
    })
      .then(response => {
        // Assurez-vous que le service worker existe et que nous obtenons bien un fichier JS.
        const contentType = response.headers.get('content-type');
        if (
          response.status === 404 ||
          (contentType != null && contentType.indexOf('javascript') === -1)
        ) {
          // Aucun service worker trouvé. Il s'agit probablement d'une autre application. Rechargez la page.
          navigator.serviceWorker.ready.then(registration => {
            registration.unregister().then(() => {
              window.location.reload();
            });
          });
        } else {
          // Service worker trouvé. Procédez comme d'habitude.
          registerValidSW(swUrl, config);
        }
      })
      .catch(() => {
        console.log(
          'Aucune connexion Internet trouvée. L\'application fonctionne en mode hors ligne.'
        );
      });
  }
  
  export function unregister() {
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.ready
        .then(registration => {
          registration.unregister();
        })
        .catch(error => {
          console.error(error.message);
        });
    }
  }
  