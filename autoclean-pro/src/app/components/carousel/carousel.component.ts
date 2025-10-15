import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

interface CarouselSlide {
  image: string;
  title: string;
  description: string;
  buttonText: string;
  buttonLink: string;
}

@Component({
  selector: 'app-carousel',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './carousel.component.html',
  styleUrls: ['./carousel.component.scss']
})
export class CarouselComponent implements OnInit, OnDestroy {
  slides: CarouselSlide[] = [
    {
      image: 'https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?w=1200',
      title: 'Produtos Premium de Detalhamento',
      description: 'Performance e brilho de alto nível para seu veículo',
      buttonText: 'Ver Produtos',
      buttonLink: '/home'
    },
    {
      image: 'https://images.unsplash.com/photo-1607860108855-64acf2078ed9?w=1200',
      title: 'Ceras e Selantes Profissionais',
      description: 'Proteção duradoura e acabamento impecável',
      buttonText: 'Comprar Agora',
      buttonLink: '/home'
    },
    {
      image: 'https://images.unsplash.com/photo-1520340356584-f9917d1eea6f?w=1200',
      title: 'Limpeza Interna Completa',
      description: 'Produtos especializados para cada superfície',
      buttonText: 'Explorar',
      buttonLink: '/home'
    }
  ];

  currentSlide = 0;
  private autoPlayInterval: any;

  ngOnInit(): void {
    this.startAutoPlay();
  }

  ngOnDestroy(): void {
    this.stopAutoPlay();
  }

  nextSlide(): void {
    this.currentSlide = (this.currentSlide + 1) % this.slides.length;
  }

  prevSlide(): void {
    this.currentSlide = this.currentSlide === 0 ? this.slides.length - 1 : this.currentSlide - 1;
  }

  goToSlide(index: number): void {
    this.currentSlide = index;
  }

  startAutoPlay(): void {
    this.autoPlayInterval = setInterval(() => {
      this.nextSlide();
    }, 5000);
  }

  stopAutoPlay(): void {
    if (this.autoPlayInterval) {
      clearInterval(this.autoPlayInterval);
    }
  }
}
