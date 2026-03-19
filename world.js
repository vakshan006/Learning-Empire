/**
 * Language Quest Empire - World Building System
 * Renders an isometric-style grid world with CSS buildings
 */

const WorldBuilder = (() => {
    const GRID_SIZE = 10;
    const TERRAIN_COLORS = [
        '#7CCD7C', '#6BBF6B', '#5CB85C', '#7CCD7C', '#8FD88F',
        '#6BBF6B', '#7CCD7C', '#5CB85C', '#8FD88F', '#6BBF6B'
    ];

    function renderWorld(containerId, buildings, level) {
        const container = document.getElementById(containerId);
        if (!container) return;

        const stage = RewardsSystem.getCivilizationStage(level);
        container.innerHTML = '';

        // Header
        const header = document.createElement('div');
        header.className = 'world-header';
        header.innerHTML = `
            <div class="world-stage-badge" style="background: ${stage.color}">
                <span class="stage-icon">${stage.icon}</span>
                <span class="stage-name">${stage.name}</span>
            </div>
            <div class="world-level-info">Level ${level}/100</div>
        `;
        container.appendChild(header);

        // Grid
        const grid = document.createElement('div');
        grid.className = 'world-grid';
        
        // Create tilemap
        const tiles = [];
        for (let row = 0; row < GRID_SIZE; row++) {
            for (let col = 0; col < GRID_SIZE; col++) {
                const tile = document.createElement('div');
                tile.className = 'world-tile';
                tile.style.backgroundColor = TERRAIN_COLORS[(row + col) % TERRAIN_COLORS.length];
                
                // Add terrain variety
                if (Math.random() > 0.7 && !buildings.find((b, i) => i === row * GRID_SIZE + col)) {
                    const terrainItems = ['🌿', '🌱', '🌾', '🍀', ''];
                    tile.innerHTML = `<span class="terrain-detail">${terrainItems[Math.floor(Math.random() * terrainItems.length)]}</span>`;
                }
                
                tiles.push(tile);
                grid.appendChild(tile);
            }
        }

        // Place buildings
        buildings.forEach((building, index) => {
            if (index < tiles.length) {
                const emoji = BUILDING_EMOJIS[building.type] || '🏠';
                tiles[index].innerHTML = `
                    <div class="building-wrapper building-pop">
                        <span class="building-emoji">${emoji}</span>
                        <span class="building-label">${building.name}</span>
                    </div>
                `;
                tiles[index].classList.add('has-building');
                tiles[index].style.backgroundColor = '#DEB887';
            }
        });

        // Add roads between buildings
        if (buildings.length > 3) {
            for (let i = 0; i < Math.min(buildings.length, GRID_SIZE); i++) {
                const roadTile = tiles[i * GRID_SIZE + Math.floor(GRID_SIZE / 2)];
                if (roadTile && !roadTile.classList.contains('has-building')) {
                    roadTile.style.backgroundColor = '#A0A0A0';
                    roadTile.innerHTML = '<span class="road-mark">═</span>';
                }
            }
        }

        // Add water features for villages+
        if (level >= 40) {
            const waterPositions = [GRID_SIZE * GRID_SIZE - 1, GRID_SIZE * GRID_SIZE - 2, GRID_SIZE * GRID_SIZE - GRID_SIZE - 1];
            waterPositions.forEach(pos => {
                if (tiles[pos] && !tiles[pos].classList.contains('has-building')) {
                    tiles[pos].style.backgroundColor = '#87CEEB';
                    tiles[pos].innerHTML = '<span class="water-detail">🌊</span>';
                }
            });
        }

        container.appendChild(grid);

        // Next building preview
        const nextBuilding = RewardsSystem.getNextBuilding(level);
        if (nextBuilding) {
            const preview = document.createElement('div');
            preview.className = 'next-building-preview';
            preview.innerHTML = `
                <p>🔜 Next: <strong>${nextBuilding.name}</strong> ${BUILDING_EMOJIS[nextBuilding.type]} at Level ${nextBuilding.level}</p>
                <div class="next-building-progress">
                    <div class="next-building-fill" style="width: ${Math.min(100, (level / nextBuilding.level) * 100)}%"></div>
                </div>
            `;
            container.appendChild(preview);
        } else if (level >= 100) {
            const complete = document.createElement('div');
            complete.className = 'empire-complete';
            complete.innerHTML = `<h3>🏆 Empire Complete! 🏆</h3><p>You've built the ultimate city!</p>`;
            container.appendChild(complete);
        }
    }

    function renderMiniWorld(containerId, buildings, level) {
        const container = document.getElementById(containerId);
        if (!container) return;

        const stage = RewardsSystem.getCivilizationStage(level);
        container.innerHTML = `
            <div class="mini-world">
                <div class="mini-world-bg" style="background: linear-gradient(135deg, ${stage.color}22, ${stage.color}44)">
                    ${buildings.slice(0, 8).map(b => `<span class="mini-building">${BUILDING_EMOJIS[b.type] || '🏠'}</span>`).join('')}
                </div>
                <div class="mini-world-label">${stage.icon} ${stage.name}</div>
            </div>
        `;
    }

    return { renderWorld, renderMiniWorld };
})();
