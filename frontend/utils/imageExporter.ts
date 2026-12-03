export const formatDate = (date: Date) => {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  const h = String(date.getHours()).padStart(2, '0');
  const min = String(date.getMinutes()).padStart(2, '0');
  const s = String(date.getSeconds()).padStart(2, '0');
  return `${y}${m}${d}_${h}${min}${s}`;
};

export const downloadBlob = (blob: Blob, filename: string) => {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
};

const normalizeColor = (color: string): string => {
  if (!color || color === 'none' || color === 'transparent') return color;
  const canvas = document.createElement('canvas');
  canvas.width = 1;
  canvas.height = 1;
  const ctx = canvas.getContext('2d');
  if (!ctx) return color;
  ctx.fillStyle = color;
  return ctx.fillStyle; // Get the browser's normalized #rrggbb or rgba(...) string
};

export const applyInlineStylesToSvg = (originalSvg: SVGSVGElement, clonedSvg: SVGSVGElement) => {
  const inliner = (original: Element, clone: HTMLElement | SVGElement) => {
    const compStyle = window.getComputedStyle(original);
    const properties = [
      'fill', 'stroke', 'stroke-width', 'font-size', 'font-weight',
      'font-family', 'opacity', 'text-anchor', 'dominant-baseline',
      'transform'
    ];
    properties.forEach(prop => {
      let val = compStyle.getPropertyValue(prop);
      if (val && val !== 'none' && val !== '') {
        if (prop === 'font-family') {
          val = 'sans-serif';
        } else if (prop === 'fill' || prop === 'stroke') {
          val = normalizeColor(val);
        }
        clone.style.setProperty(prop, val);
      }
    });

    const origChildren = Array.from(original.children);
    const cloneChildren = Array.from(clone.children) as (HTMLElement | SVGElement)[];
    origChildren.forEach((child, i) => {
      if (cloneChildren[i]) inliner(child, cloneChildren[i]);
    });
  };
  inliner(originalSvg, clonedSvg);
};

export const exportSvgToPng = async (
  containerOrSvg: HTMLElement | SVGSVGElement,
  filenamePrefix: string,
  title?: string
) => {
  try {
    let originalSvg: SVGSVGElement | null = null;
    if (containerOrSvg instanceof SVGSVGElement) {
      originalSvg = containerOrSvg;
    } else {
      originalSvg = containerOrSvg.querySelector('svg');
    }

    if (!originalSvg) {
      console.warn('SVG element not found for export');
      return;
    }

    const container = containerOrSvg instanceof HTMLElement ? containerOrSvg : originalSvg.parentElement;
    const clonedSvg = originalSvg.cloneNode(true) as SVGSVGElement;
    clonedSvg.setAttribute('xmlns', 'http://www.w3.org/2000/svg');

    const rect = originalSvg.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    clonedSvg.setAttribute('width', width.toString());
    clonedSvg.setAttribute('height', height.toString());
    if (!clonedSvg.hasAttribute('viewBox')) {
      clonedSvg.setAttribute('viewBox', `0 0 ${width} ${height}`);
    }

    applyInlineStylesToSvg(originalSvg, clonedSvg);

    const serializer = new XMLSerializer();
    const svgString = serializer.serializeToString(clonedSvg);
    const svgBlob = new Blob([svgString], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(svgBlob);

    const img = new Image();
    img.src = url;
    
    await new Promise<void>((resolve, reject) => {
      img.onload = () => resolve();
      img.onerror = () => reject(new Error('SVG loading failed'));
    });

    const scale = 2;
    const padding = 24;
    
    let legendHTML: HTMLElement | null = null;
    if (container) {
      legendHTML = container.querySelector('.recharts-legend-wrapper');
    }

    const titleHeight = title ? 40 : 0;
    const legendHeight = legendHTML ? legendHTML.getBoundingClientRect().height : 0;
    
    const canvasWidth = (width + padding * 2) * scale;
    const canvasHeight = (height + padding * 2 + titleHeight + legendHeight) * scale;

    const canvas = document.createElement('canvas');
    canvas.width = canvasWidth;
    canvas.height = canvasHeight;
    
    const ctx = canvas.getContext('2d');
    if (!ctx) {
        URL.revokeObjectURL(url);
        return;
    }

    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, canvasWidth, canvasHeight);

    if (title) {
      ctx.fillStyle = '#1e293b';
      ctx.font = `bold ${16 * scale}px sans-serif`;
      ctx.textBaseline = 'top';
      ctx.fillText(title, padding * scale, padding * scale);
    }

    const imgY = padding * scale + titleHeight * scale;
    ctx.drawImage(img, padding * scale, imgY, width * scale, height * scale);

    if (legendHTML) {
      const legendY = imgY + height * scale + 10 * scale;
      const items = legendHTML.querySelectorAll('.recharts-legend-item');
      let currentX = padding * scale;
      items.forEach(item => {
        const textNode = item.querySelector('.recharts-legend-item-text');
        const text = textNode ? textNode.textContent || '' : '';
        
        let iconColor = '#000000';
        const svgIcon = item.querySelector('svg');
        if (svgIcon) {
            const path = svgIcon.querySelector('path');
            if (path) {
                const fill = path.getAttribute('fill');
                const stroke = path.getAttribute('stroke');
                iconColor = (fill && fill !== 'none') ? fill : (stroke && stroke !== 'none') ? stroke : iconColor;
            }
        }
        iconColor = normalizeColor(iconColor);

        ctx.fillStyle = iconColor;
        ctx.fillRect(currentX, legendY + 2 * scale, 12 * scale, 12 * scale);
        
        ctx.fillStyle = '#475569';
        ctx.font = `${12 * scale}px sans-serif`;
        ctx.textBaseline = 'top';
        ctx.fillText(text, currentX + 18 * scale, legendY);
        
        const textWidth = ctx.measureText(text).width;
        currentX += 18 * scale + textWidth + 16 * scale;
      });
    }

    URL.revokeObjectURL(url);

    canvas.toBlob(blob => {
      if (blob) {
        downloadBlob(blob, `${filenamePrefix}_${formatDate(new Date())}.png`);
      }
    }, 'image/png');
  } catch (error) {
    console.error('Error exporting SVG to PNG:', error);
    alert('画像の書き出しに失敗しました');
  }
};

export const exportSvgFile = (
  containerOrSvg: HTMLElement | SVGSVGElement,
  filenamePrefix: string
) => {
  try {
    let originalSvg: SVGSVGElement | null = null;
    if (containerOrSvg instanceof SVGSVGElement) {
      originalSvg = containerOrSvg;
    } else {
      originalSvg = containerOrSvg.querySelector('svg');
    }

    if (!originalSvg) return;

    const clonedSvg = originalSvg.cloneNode(true) as SVGSVGElement;
    clonedSvg.setAttribute('xmlns', 'http://www.w3.org/2000/svg');

    const rect = originalSvg.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    clonedSvg.setAttribute('width', width.toString());
    clonedSvg.setAttribute('height', height.toString());
    if (!clonedSvg.hasAttribute('viewBox')) {
      clonedSvg.setAttribute('viewBox', `0 0 ${width} ${height}`);
    }

    applyInlineStylesToSvg(originalSvg, clonedSvg);

    const serializer = new XMLSerializer();
    const svgString = serializer.serializeToString(clonedSvg);
    const blob = new Blob([svgString], { type: 'image/svg+xml;charset=utf-8' });
    downloadBlob(blob, `${filenamePrefix}_${formatDate(new Date())}.svg`);
  } catch (error) {
    console.error('Error exporting SVG file:', error);
    alert('画像の書き出しに失敗しました');
  }
};

export const exportWordCloudToPng = async (
  container: HTMLElement,
  filenamePrefix: string,
  title?: string
) => {
  try {
    const wordContainer = container.querySelector('[data-export-cloud-area="true"]') as HTMLElement;
    if (!wordContainer) return;

    const rect = wordContainer.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;

    const scale = 2;
    const padding = 24;
    
    const legendContainer = container.querySelector('[data-export-legend="true"]');
    const legendHeight = legendContainer ? 30 : 0;
    const titleHeight = title ? 40 : 0;

    const canvasWidth = (width + padding * 2) * scale;
    const canvasHeight = (height + padding * 2 + titleHeight + legendHeight) * scale;

    const canvas = document.createElement('canvas');
    canvas.width = canvasWidth;
    canvas.height = canvasHeight;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, canvasWidth, canvasHeight);

    if (title) {
      ctx.fillStyle = '#1e293b';
      ctx.font = `bold ${16 * scale}px sans-serif`;
      ctx.textBaseline = 'top';
      ctx.fillText(title, padding * scale, padding * scale);
    }

    let currentLegendY = padding * scale + titleHeight * scale;
    if (legendContainer) {
      const items = legendContainer.querySelectorAll('span.flex');
      let currentX = padding * scale;
      items.forEach(item => {
        const dot = item.querySelector('span.rounded-full');
        const text = item.textContent || '';
        if (dot) {
          const bg = window.getComputedStyle(dot).backgroundColor;
          ctx.fillStyle = normalizeColor(bg);
          ctx.beginPath();
          ctx.arc(currentX + 5 * scale, currentLegendY + 6 * scale, 5 * scale, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.fillStyle = '#475569';
        ctx.font = `${12 * scale}px sans-serif`;
        ctx.textBaseline = 'middle';
        ctx.fillText(text, currentX + 14 * scale, currentLegendY + 6 * scale);
        currentX += ctx.measureText(text).width + 24 * scale;
      });
    }

    const wordYOffset = padding * scale + titleHeight * scale + legendHeight * scale;
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(padding * scale, wordYOffset, width * scale, height * scale);

    const buttons = wordContainer.querySelectorAll('button');
    buttons.forEach(btn => {
      const btnRect = btn.getBoundingClientRect();
      const style = window.getComputedStyle(btn);
      const x = btnRect.left - rect.left;
      const y = btnRect.top - rect.top;
      
      const fontSize = parseFloat(style.fontSize);
      const color = normalizeColor(style.color);
      const fontWeight = style.fontWeight;
      // Fallback to sans-serif to prevent double quotes issue from Tailwind v4
      const fontFamily = 'sans-serif';

      ctx.fillStyle = color;
      ctx.font = `${fontWeight} ${fontSize * scale}px ${fontFamily}`;
      ctx.textBaseline = 'top';
      
      let spanX = x * scale;
      
      const paddingLeft = parseFloat(style.paddingLeft);
      const paddingTop = parseFloat(style.paddingTop);
      spanX += paddingLeft * scale;
      const actualY = y * scale + paddingTop * scale;

      btn.childNodes.forEach(node => {
          if (node.nodeType === Node.TEXT_NODE) {
              const text = node.textContent?.trim();
              if (text) {
                  ctx.font = `${fontWeight} ${fontSize * scale}px ${fontFamily}`;
                  ctx.fillText(text, padding * scale + spanX, wordYOffset + actualY);
                  spanX += ctx.measureText(text).width;
              }
          } else if (node.nodeType === Node.ELEMENT_NODE) {
              const el = node as HTMLElement;
              const elStyle = window.getComputedStyle(el);
              const elFontSize = parseFloat(elStyle.fontSize);
              const text = el.textContent?.trim();
              if (text) {
                  ctx.font = `normal ${elFontSize * scale}px ${fontFamily}`;
                  spanX += 4 * scale;
                  ctx.fillText(text, padding * scale + spanX, wordYOffset + actualY + (fontSize - elFontSize) * scale * 0.8);
                  spanX += ctx.measureText(text).width;
              }
          }
      });
    });

    canvas.toBlob(blob => {
      if (blob) {
        downloadBlob(blob, `${filenamePrefix}_${formatDate(new Date())}.png`);
      }
    }, 'image/png');
  } catch (error) {
    console.error('Error exporting Word Cloud to PNG:', error);
    alert('画像の書き出しに失敗しました');
  }
};