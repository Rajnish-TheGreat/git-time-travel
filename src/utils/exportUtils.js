// Export utilities for PNG/PDF generation
import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';

export const exportAsPNG = async (elementId, filename = 'git-time-travel') => {
  try {
    const element = document.getElementById(elementId);
    if (!element) {
      throw new Error('Element not found');
    }

    const canvas = await html2canvas(element, {
      backgroundColor: '#1e1b4b',
      scale: 2,
      logging: false,
      useCORS: true,
    });

    // Convert to blob and download
    canvas.toBlob((blob) => {
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.download = `${filename}.png`;
      link.href = url;
      link.click();
      URL.revokeObjectURL(url);
    });

    return true;
  } catch (error) {
    console.error('PNG export failed:', error);
    throw new Error('Failed to export as PNG');
  }
};

export const exportAsPDF = async (elementId, filename = 'git-time-travel') => {
  try {
    const element = document.getElementById(elementId);
    if (!element) {
      throw new Error('Element not found');
    }

    const canvas = await html2canvas(element, {
      backgroundColor: '#1e1b4b',
      scale: 2,
      logging: false,
      useCORS: true,
    });

    const imgData = canvas.toDataURL('image/png');
    
    // Calculate PDF dimensions
    const imgWidth = 210; // A4 width in mm
    const imgHeight = (canvas.height * imgWidth) / canvas.width;
    
    const pdf = new jsPDF({
      orientation: imgHeight > imgWidth ? 'portrait' : 'landscape',
      unit: 'mm',
      format: 'a4',
    });

    pdf.addImage(imgData, 'PNG', 0, 0, imgWidth, imgHeight);
    pdf.save(`${filename}.pdf`);

    return true;
  } catch (error) {
    console.error('PDF export failed:', error);
    throw new Error('Failed to export as PDF');
  }
};

// Local storage utilities for favorites
export const saveFavoriteRepo = (repoFullName, repoData) => {
  try {
    const favorites = getFavoriteRepos();
    const favorite = {
      fullName: repoFullName,
      name: repoData.repo.name,
      description: repoData.repo.description,
      stars: repoData.repo.stars,
      savedAt: new Date().toISOString(),
    };

    // Remove if already exists
    const filtered = favorites.filter(f => f.fullName !== repoFullName);
    filtered.unshift(favorite);

    // Keep only last 10
    const limited = filtered.slice(0, 10);

    localStorage.setItem('git-time-travel-favorites', JSON.stringify(limited));
    return true;
  } catch (error) {
    console.error('Failed to save favorite:', error);
    return false;
  }
};

export const removeFavoriteRepo = (repoFullName) => {
  try {
    const favorites = getFavoriteRepos();
    const filtered = favorites.filter(f => f.fullName !== repoFullName);
    localStorage.setItem('git-time-travel-favorites', JSON.stringify(filtered));
    return true;
  } catch (error) {
    console.error('Failed to remove favorite:', error);
    return false;
  }
};

export const getFavoriteRepos = () => {
  try {
    const stored = localStorage.getItem('git-time-travel-favorites');
    return stored ? JSON.parse(stored) : [];
  } catch (error) {
    console.error('Failed to get favorites:', error);
    return [];
  }
};

export const isFavorite = (repoFullName) => {
  const favorites = getFavoriteRepos();
  return favorites.some(f => f.fullName === repoFullName);
};
