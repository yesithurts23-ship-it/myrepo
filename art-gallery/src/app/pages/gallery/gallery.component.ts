import { Component } from '@angular/core';
import artworks from '../../../assets/data/artworks.json';

@Component({
  selector: 'app-gallery',
  templateUrl: './gallery.component.html',
  styleUrls: ['./gallery.component.css']
})
export class GalleryComponent {
  artworksList = artworks;
}
