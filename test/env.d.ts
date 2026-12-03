declare namespace Cloudflare {
  interface Env {
    ESTADO: DurableObjectNamespace<import("../src/estado").Estado>;
    HUB_HMAC_SECRET: string;
  }
}
