import { Component, Input } from "@angular/core";

interface Artist {
  id: string,
  name: string,
  img: string
}


@Component({
  imports: [],
  selector: "app-artists",
  styleUrls: ["./artists.css"],
  templateUrl: "./artists.html",
})
export class Artists {
  @Input({ required: true }) artist?: Artist | undefined;


}
