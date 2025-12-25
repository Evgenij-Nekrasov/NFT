import type { NFTFromAPI, NFTCard } from '../types';

const NFT_IMAGES = [
  'https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?w=400&h=400&fit=crop',
  'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=400&h=400&fit=crop',
  'https://images.unsplash.com/photo-1634986666676-ec8fd927c23d?w=400&h=400&fit=crop',
  'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=400&h=400&fit=crop',
  'https://images.unsplash.com/photo-1635322966219-b75ed372eb01?w=400&h=400&fit=crop',
  'https://images.unsplash.com/photo-1642104704074-907c0698cbd9?w=400&h=400&fit=crop',
  'https://images.unsplash.com/photo-1618172193622-ae2d025f4032?w=400&h=400&fit=crop',
  'https://images.unsplash.com/photo-1618172193763-c511deb635ca?w=400&h=400&fit=crop',
  'https://images.unsplash.com/photo-1617791160505-6f00504e3519?w=400&h=400&fit=crop',
  'https://images.unsplash.com/photo-1614854262318-831574f15f1f?w=400&h=400&fit=crop',
];

export const getRandomImage = (): string => {
  return NFT_IMAGES[Math.floor(Math.random() * NFT_IMAGES.length)];
};

export const generateRandomBid = (): number => {
  return parseFloat((Math.random() * 10 + 0.1).toFixed(2));
};

export const generateRandomEndTime = (): Date => {
  const now = new Date();
  const hoursToAdd = Math.floor(Math.random() * 48) + 1;
  return new Date(now.getTime() + hoursToAdd * 60 * 60 * 1000);
};

export const transformNFTData = (apiData: NFTFromAPI[]): NFTCard[] => {
  return apiData.slice(0, 20).map((nft) => ({
    id: nft.id,
    name: nft.name,
    image: getRandomImage(),
    currentBid: generateRandomBid(),
    endTime: generateRandomEndTime(),
  }));
};

export const formatTimeRemaining = (endTime: Date): string => {
  const now = new Date();
  const diff = endTime.getTime() - now.getTime();

  if (diff <= 0) return 'Ended';

  const hours = Math.floor(diff / (1000 * 60 * 60));
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((diff % (1000 * 60)) / 1000);

  return `${hours.toString().padStart(2, '0')}:${minutes
    .toString()
    .padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
};
