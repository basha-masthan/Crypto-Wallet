import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';

export interface WalletData {
  mnemonic: string;
  addresses: {
    btc_testnet: string;
    eth_sepolia: string;
    tron_nile: string; // or boolean if failed, but we expect string now
  };
}

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private apiUrl = 'http://localhost:3000/api/generate-wallet';

  constructor(private http: HttpClient) { }

  generateWallet(): Observable<WalletData> {
    console.log('API Service: Requesting to', this.apiUrl);
    return this.http.get<WalletData>(this.apiUrl).pipe(
      tap({
        next: (val) => console.log('API Service: Received', val),
        error: (err) => console.error('API Service: Error', err)
      })
    );
  }
}
