// Web3Forms emails the fields to the address its access key belongs to.
export async function sendForm(key: string, fields: Record<string, string>): Promise<boolean> {
  try {
    const response = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ access_key: key, ...fields }),
      signal: AbortSignal.timeout(15_000),
    });
    const result = await response.json();
    return response.ok && result.success === true;
  } catch {
    return false;
  }
}
