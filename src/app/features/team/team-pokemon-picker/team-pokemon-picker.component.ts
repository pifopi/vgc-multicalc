import { booleanAttribute, Component, computed, inject, input, output, signal } from "@angular/core"
import { PokemonSpriteComponent } from "@features/pokemon-sprite/pokemon-sprite.component"
import { Pokemon } from "@multicalc/model"
import { InputSelectComponent } from "@shared/input-select/input-select.component"
import { LocalizeNamePipe } from "@shared/localize/localize-name.pipe"
import { CalcStore } from "@store/calc-store"

@Component({
  selector: "app-team-pokemon-picker",
  imports: [InputSelectComponent, PokemonSpriteComponent, LocalizeNamePipe],
  templateUrl: "./team-pokemon-picker.component.html",
  styleUrl: "./team-pokemon-picker.component.scss"
})
export class TeamPokemonPickerComponent {
  store = inject(CalcStore)

  reverse = input(false, { transform: booleanAttribute })

  pokemonSelected = output<Pokemon>()

  chosenTeamId = signal<string | null>(null)

  teams = computed(() => this.store.teams().filter(team => !team.isEmpty()))

  teamOptions = computed(() => this.teams().map(team => ({ key: team.name, value: team.id })))

  selectedTeam = computed(() => {
    const teams = this.teams()

    return teams.find(team => team.id === this.chosenTeamId()) ?? teams.find(team => team.active) ?? teams[0]
  })
}
