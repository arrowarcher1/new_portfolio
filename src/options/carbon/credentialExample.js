// A small local analogy for the capstone flow. Keys and requests only live
// in this tab. This is not the Credo or on-chain verification implementation.
const algorithm = { name: 'ECDSA', hash: 'SHA-256' }
const encode = value => new TextEncoder().encode(JSON.stringify(value))

export async function issueExample() {
  const subtle = globalThis.crypto?.subtle
  const keys = () => subtle.generateKey({ name: 'ECDSA', namedCurve: 'P-256' }, false, ['sign', 'verify'])
  const [issuer, holder] = subtle ? await Promise.all([keys(), keys()]) : []
  const claim = 'Student'
  const signature = issuer && await subtle.sign(algorithm, issuer.privateKey, encode(claim))
  const challenge = globalThis.crypto.getRandomValues(new Uint32Array(4)).join('-')
  const request = { challenge, verifier: 'A', claim }
  const credential = { claim, signed: Boolean(issuer) }

  return {
    credential,
    async present() {
      const proof = holder && await subtle.sign(algorithm, holder.privateKey, encode(request))
      let used = false
      return async function verify(value, verifier, issuerActive) {
        if (verifier !== request.verifier) return 'wrongVerifier'
        if (used) return 'replay'
        if (!issuerActive) return 'inactive'
        const valid = issuer
          ? await subtle.verify(algorithm, issuer.publicKey, signature, encode(value)) &&
            await subtle.verify(algorithm, holder.publicKey, proof, encode({ ...request, claim: value }))
          : value === claim
        if (!valid) return 'altered'
        used = true
        return 'verified'
      }
    },
  }
}
