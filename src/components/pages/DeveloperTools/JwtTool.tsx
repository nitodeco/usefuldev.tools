'use client';

import { useState } from 'react';

import { Button } from '@/components/ui/button';
import { decodeJwt } from '@/lib/jwt';

import { Editor, Output, Tool, Result } from './Controls';

export function JwtTool() {
  const [token, setToken] = useState('');

  return (
    <Tool name='jwt'>
      <p className='rounded-lg border p-3 text-sm'>
        Decoded locally. The signature is unverified. Anyone can change these claims.
      </p>
      <Editor label='JWT or Bearer token' value={token} onChange={setToken} />
      <Button className='self-start' variant='outline' disabled={!token} onClick={() => setToken('')}>
        Clear token
      </Button>
      {token.trim() && (
        <Result>
          {() => {
            const { header, claims, times } = decodeJwt(token);

            return (
              <>
                <Output label='Header' value={JSON.stringify(header, null, 2)} />
                <Output label='Payload' value={JSON.stringify(claims, null, 2)} />
                {times.length > 0 && (
                  <Output
                    label='Claim times in UTC'
                    value={times.map(({ key, instant }) => `${key}  ${instant.toISOString()}`).join('\n')}
                  />
                )}
              </>
            );
          }}
        </Result>
      )}
    </Tool>
  );
}
