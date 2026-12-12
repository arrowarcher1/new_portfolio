export const highlights = {
  Vitu: {
    result: 'Built the backend for digital vehicle title transfers',
    detail: 'I built ASP.NET Core APIs that let verified users transfer a title with a time-limited code. Auction houses could check a title without gaining permission to transfer it. I used immudb to record a tamper-evident history of each transfer.',
    extra: 'I also made a separate support analytics pipeline roughly 32× faster by processing conversations in parallel.',
  },
  Oracle: {
    result: 'Connected a digital wallet to an on-chain credential verifier',
    detail: 'I built the steps that issue a credential, deliver it to a Credo wallet over DIDComm, and present it to a verifier. In Solidity, I made each verification request usable only once, so a copied proof couldn’t be accepted again.',
    extra: 'I also implemented credential delegation and revocation in Go for Oracle Blockchain Platform.',
  },
  'Vomar Products': {
    result: '75% less time spent looking up production jobs',
    detail: 'I built a live production tracker for 50+ employees managing 166+ manufacturing jobs. The shop floor could see status changes immediately instead of hunting through shared files.',
    extra: 'I synced JobBOSS with SQL Server every five minutes, eliminating version conflicts that cost the team over 15 hours of rework each week.',
  },
  'Lehigh University': {
    result: 'Optimized how compilers write to persistent memory',
    detail: 'I built a C++ framework with LLVM and designed APIs that let researchers test how data is stored locally and across a network using RDMA.',
  },
}
