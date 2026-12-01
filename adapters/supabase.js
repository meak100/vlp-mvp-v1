(function (g) {
  "use strict";

  var V = g.VLP = g.VLP || {};
  V.adapters = V.adapters || {};

  var client = null;

  V.adapters.supabase = {

    init: function (url, publishableKey) {
      if (!g.supabase || !g.supabase.createClient) {
        throw new Error("Supabase SDK is not loaded");
      }

      if (!url || !publishableKey) {
        throw new Error("Supabase configuration is missing");
      }

      client = g.supabase.createClient(
        url,
        publishableKey,
        {
          auth: {
            persistSession: true,
            autoRefreshToken: true,
            detectSessionInUrl: true
          }
        }
      );

      return client;
    },

    getClient: function () {
      if (!client) {
        throw new Error("Supabase is not initialized");
      }

      return client;
    },

    isInitialized: function () {
      return client !== null;
    }

  };

})(window);
