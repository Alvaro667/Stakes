import { 
    DefaultLoader, 
    Engine, 
    ExcaliburGraphicsContext, 
    Scene, 
    SceneActivationContext, 
    vec,
    Sprite,
    SpriteSheet,
    TileMap,
    Vector,
 } from "excalibur";

 import { Player } from "../actors/player";
 import { AmmoIndicator } from "../ui/AmmoIndicator";
 import { ChunkGenerator }    from "../world/ChunkGenerator";
 import { Resources }        from "../resources/resources";
 import { TILE_SIZE, CHUNK, Z } from "../config/WorldConfig";
 
type Sprites = {
    rua: Sprite;
    calcada: Sprite;
    predio: Sprite;
    casa: Sprite;
}


export class MyLevel extends Scene {
    
    private baseSeed = 0; //input do usuário
    private tilemap!: TileMap;
    private chunkCoordenadas = vec(0,0);
    private sprites!: Sprites;  
    
    private loadChunk(coord: Vector) {
        this.tilemap = new TileMap({
            //compare com as dimensões do mapa do jogo
            rows: CHUNK.rows,
            columns: CHUNK.columns,
            tileWidth: TILE_SIZE,
            tileHeight: TILE_SIZE,
        });
        this.tilemap.z = Z.chao;

        const level = ChunkGenerator.generateLevel(this.baseSeed, this.chunkCoordenadas);
        level.forEach((linha, y) => {
            linha.forEach((elemento, x) => {
                if(elemento == "w") this.tilemap.getTile(x, y)?.addGraphic(this.sprites.predio);
                if(elemento == " ") this.tilemap.getTile(x, y)?.addGraphic(this.sprites.rua);                
            });
        });

        this.add(this.tilemap);

    }


    override onInitialize(engine: Engine): void {
        // Scene.onInitialize is where we recommend you perform the composition for your game
        const ammoIndicator = new AmmoIndicator();
        const player = new Player( this, ammoIndicator );
        this.add(player); // Actors need to be added to a scene to be drawn
        this.add(ammoIndicator);

        const alvaroPack = Resources.Tiles;

        const spriteSheet = SpriteSheet.fromImageSource({
            image: alvaroPack,
            grid: {
                rows:     12,
                columns:  11,
                spriteHeight: 16,
                spriteWidth:  16,
            },
            spacing: {
                margin: {
                x: 1,
                y: 1,
                },
            },
        });

        this.sprites = {
            rua:        spriteSheet.getSprite(0,0),
            calcada:    spriteSheet.getSprite(0,1),
            predio:     spriteSheet.getSprite(0,2),
            casa:       spriteSheet.getSprite(0,3),
        }



        this.loadChunk(this.chunkCoordenadas)
        //console.log(ChunkGenerator.generateLevel(123456, this.chunkCoordenadas));
    }

    override onPreLoad(loader: DefaultLoader): void {
        // Add any scene specific resources to load
    }

    override onActivate(context: SceneActivationContext<unknown>): void {
        // Called when Excalibur transitions to this scene
        // Only 1 scene is active at a time
    }

    override onDeactivate(context: SceneActivationContext): void {
        // Called when Excalibur transitions away from this scene
        // Only 1 scene is active at a time
    }

    override onPreUpdate(engine: Engine, elapsedMs: number): void {

        // Called before anything updates in the scene
    }

    override onPostUpdate(engine: Engine, elapsedMs: number): void {
        // Called after everything updates in the scene
    }

    override onPreDraw(ctx: ExcaliburGraphicsContext, elapsedMs: number): void {
        // Called before Excalibur draws to the screen
    }

    override onPostDraw(ctx: ExcaliburGraphicsContext, elapsedMs: number): void {
        // Called after Excalibur draws to the screen
    }
}