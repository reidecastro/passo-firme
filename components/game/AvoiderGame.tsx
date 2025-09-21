import React, { useRef, useEffect, useState, useCallback } from 'react';
import Button from '../ui/Button';

const GAME_WIDTH = 320;
const GAME_HEIGHT = 480;
const PLAYER_WIDTH = 30;
const PLAYER_HEIGHT = 30;
const OBSTACLE_WIDTH = 25;
const OBSTACLE_HEIGHT = 40;
const PLAYER_SPEED = 5;
const OBSTACLE_SPEED = 3.3; 
const OBSTACLE_COUNT = 5;

interface Obstacle {
    x: number;
    y: number;
}

type GameState = 'ready' | 'playing' | 'gameOver';

const AvoiderGame: React.FC = () => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    
    // Game logic refs
    const playerRef = useRef({ x: GAME_WIDTH / 2 - PLAYER_WIDTH / 2, y: GAME_HEIGHT - PLAYER_HEIGHT - 10 });
    const obstaclesRef = useRef<Obstacle[]>([]);
    const gameLoopRef = useRef<number | null>(null);
    const keysPressedRef = useRef<{ [key: string]: boolean }>({});
    const touchDirectionRef = useRef<'left' | 'right' | null>(null);
    const scoreRef = useRef(0);

    // React state for UI updates and game flow control
    const [gameState, setGameState] = useState<GameState>('ready');
    const [score, setScore] = useState(0);

    const resetObstacle = useCallback((index: number) => {
        obstaclesRef.current[index] = {
            x: Math.random() * (GAME_WIDTH - OBSTACLE_WIDTH),
            y: -Math.random() * GAME_HEIGHT,
        };
    }, []);

    const gameLoop = useCallback(() => {
        const canvas = canvasRef.current;
        const ctx = canvas?.getContext('2d');
        if (!ctx || !canvas) return;
        
        // Update player position based on input
        let newX = playerRef.current.x;
        if (keysPressedRef.current['ArrowLeft'] || touchDirectionRef.current === 'left') {
            newX -= PLAYER_SPEED;
        }
        if (keysPressedRef.current['ArrowRight'] || touchDirectionRef.current === 'right') {
            newX += PLAYER_SPEED;
        }
        playerRef.current.x = Math.max(0, Math.min(newX, GAME_WIDTH - PLAYER_WIDTH));
        
        ctx.clearRect(0, 0, GAME_WIDTH, GAME_HEIGHT);

        // Draw player
        ctx.fillStyle = '#16a34a'; // Green pixel player
        ctx.fillRect(playerRef.current.x, playerRef.current.y, PLAYER_WIDTH, PLAYER_HEIGHT);

        // Update and draw obstacles, checking for collisions
        obstaclesRef.current.forEach((obstacle, index) => {
            obstacle.y += OBSTACLE_SPEED;

            // Collision check
            if (
                playerRef.current.x < obstacle.x + OBSTACLE_WIDTH &&
                playerRef.current.x + PLAYER_WIDTH > obstacle.x &&
                playerRef.current.y < obstacle.y + OBSTACLE_HEIGHT &&
                playerRef.current.y + PLAYER_HEIGHT > obstacle.y
            ) {
                setGameState('gameOver');
                return;
            }

            // Reset obstacle if it goes off-screen
            if (obstacle.y > GAME_HEIGHT) {
                scoreRef.current += 1;
                setScore(scoreRef.current);
                resetObstacle(index);
            }

            // Draw obstacle
            ctx.fillStyle = '#dc2626'; // Red pixel obstacle
            ctx.fillRect(obstacle.x, obstacle.y, OBSTACLE_WIDTH, OBSTACLE_HEIGHT);
        });

        gameLoopRef.current = requestAnimationFrame(gameLoop);
    }, [resetObstacle]);

    const setupGame = useCallback(() => {
        scoreRef.current = 0;
        setScore(0);
        playerRef.current = { x: GAME_WIDTH / 2 - PLAYER_WIDTH / 2, y: GAME_HEIGHT - PLAYER_HEIGHT - 10 };
        obstaclesRef.current = Array(OBSTACLE_COUNT).fill(null).map((_, i) => {
             return {
                x: Math.random() * (GAME_WIDTH - OBSTACLE_WIDTH),
                y: -Math.random() * GAME_HEIGHT * (i / OBSTACLE_COUNT),
             };
        });
    }, []);

    // Effect to control the game loop based on gameState
    useEffect(() => {
        if (gameState === 'playing') {
            setupGame();
            gameLoopRef.current = requestAnimationFrame(gameLoop);
        } else {
            if (gameLoopRef.current) {
                cancelAnimationFrame(gameLoopRef.current);
                gameLoopRef.current = null;
            }
        }

        return () => {
            if (gameLoopRef.current) {
                cancelAnimationFrame(gameLoopRef.current);
            }
        };
    }, [gameState, setupGame, gameLoop]);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const handleKeyDown = (e: KeyboardEvent) => { keysPressedRef.current[e.key] = true; };
        const handleKeyUp = (e: KeyboardEvent) => { keysPressedRef.current[e.key] = false; };
        
        const handleTouchStart = (e: TouchEvent) => {
            e.preventDefault();
            const touchX = e.touches[0].clientX - canvas.getBoundingClientRect().left;
            touchDirectionRef.current = (touchX < GAME_WIDTH / 2) ? 'left' : 'right';
        };
        const handleTouchEnd = (e: TouchEvent) => {
            e.preventDefault();
            touchDirectionRef.current = null;
        };

        window.addEventListener('keydown', handleKeyDown);
        window.addEventListener('keyup', handleKeyUp);
        canvas.addEventListener('touchstart', handleTouchStart, { passive: false });
        canvas.addEventListener('touchend', handleTouchEnd, { passive: false });
        canvas.addEventListener('touchcancel', handleTouchEnd, { passive: false });

        return () => {
            window.removeEventListener('keydown', handleKeyDown);
            window.removeEventListener('keyup', handleKeyUp);
            canvas.removeEventListener('touchstart', handleTouchStart);
            canvas.removeEventListener('touchend', handleTouchEnd);
            canvas.removeEventListener('touchcancel', handleTouchEnd);
        };
    }, []);

    return (
        <div className="relative" style={{ width: GAME_WIDTH, height: GAME_HEIGHT }}>
            <canvas
                ref={canvasRef}
                width={GAME_WIDTH}
                height={GAME_HEIGHT}
                className={`bg-gray-900 rounded-lg ${gameState === 'ready' ? 'invisible' : ''}`}
                aria-label="Área do jogo"
            />
            
            {gameState === 'ready' && (
                <div className="absolute inset-0 bg-black flex flex-col items-center justify-center text-white p-6 text-center rounded-lg">
                    <p className="mb-8 text-base leading-relaxed">
                        Imagine que todos os inimigos do jogo são garrafas de diversos tipos de Bebidas Alcoólicas. Sua missão é se desviar deles a todo custo. Boa Sorte !
                    </p>
                    <div className="w-full max-w-xs">
                       <Button onClick={() => setGameState('playing')}>Iniciar Jogo</Button>
                    </div>
                </div>
            )}

            {gameState === 'gameOver' && (
                <div className="absolute inset-0 bg-black bg-opacity-70 flex flex-col items-center justify-center text-white p-4">
                    <h2 className="text-4xl font-bold mb-2">Fim de Jogo</h2>
                    <p className="text-xl mb-6">Sua pontuação final: {score}</p>
                    <div className="w-full max-w-xs">
                       <Button onClick={() => setGameState('playing')}>Jogar Novamente</Button>
                    </div>
                </div>
            )}
            
            {gameState === 'playing' && (
                 <div className="absolute top-2 left-2 text-white font-bold text-lg" style={{textShadow: '1px 1px 2px black'}} aria-live="polite">
                    Pontos: {score}
                </div>
            )}
        </div>
    );
};

export default AvoiderGame;