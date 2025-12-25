export interface NFTFromAPI {
  id: string;
  name: string;
  contract_address: string | null;
  asset_platform_id: string;
  symbol: string;
}

export interface NFTCard {
  id: string;
  name: string;
  image: string;
  currentBid: number;
  endTime: Date;
}

export interface NFTState {
  items: NFTCard[];
  loading: boolean;
  error: string | null;
}
