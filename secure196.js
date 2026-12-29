'use strict';
// A build switch, never controlled by URLs, local preferences or the database.
// New activation also requires the independent server switch and one invitation.
Object.defineProperty(globalThis,'Secure196',{value:Object.freeze({enabled:false}),writable:false,configurable:false});
