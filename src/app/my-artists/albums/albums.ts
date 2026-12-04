import { Component, Input } from "@angular/core";

interface Album {
  id: string,
  name: string,
  img: string,
  year_created: string,
  artist: string
}


@Component({
  imports: [],
  selector: "app-albums",
  styleUrl: "../artists/artists.css",
  templateUrl: "./albums.html",
})
export class Albums {
  @Input({ required: true }) album: Album | undefined;

}
