interface ClientCredentials {
  id: string
  secret: string
}

interface TokenResponse {
  access_token: string
  expires_in: number
  token_type: string
}

interface ApiKey {
  expiry: number
  access_token: string
  token_type: string
}

namespace Auth {
  export function getTokenFromClientCredentials(credentials: ClientCredentials): ApiKey {
    const response: TokenResponse = jSONRequest('https://osu.ppy.sh/oauth/token', {
      method: 'post',
      payload: {
        client_id: credentials.id,
        client_secret: credentials.secret,
        grant_type: 'client_credentials',
        scope: 'public'
      }
    });

    return {
      access_token: response.access_token,
      token_type: response.token_type,
      expiry: new Date().getTime() + (response.expires_in * 1000)
    };
  }

  export function isExpired(key: ApiKey) {
    return key.expiry >= new Date().getTime()
  }
}
