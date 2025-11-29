import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

// Import artworks JSON (only if you already added resolveJsonModule)
import artworks from '../../../assets/data/artworks.json';

@Component({
  selector: 'app-artwork-details',
  templateUrl: './artwork-details.component.html',
  styleUrls: ['./artwork-details.component.css']
})
export class ArtworkDetailsComponent implements OnInit {

  art: any; // <-- This fixes your error

  constructor(private route: ActivatedRoute) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));

    // Find artwork by ID
    this.art = artworks.find((item: any) => item.id === id);

    // If no artwork found, fallback
    if (!this.art) {
      console.warn('Artwork not found. Using sample.');
      this.art = {
        title: "Sample Artwork",
        artist: "Unknown Artist",
        image: "https://picsum.photos/800/500?random=100",
        description: "This is a placeholder description.",
        category: "Abstract",
        year: "2023",
        dimensions: "80 x 60 cm"
      };
    }
  }
}
