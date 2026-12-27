<!-- ==========================================
         SECCIÓN: MODAL PARA VER IMAGEN EN GRANDE
         ========================================== -->
    <div id="imagenModal" class="modal-overlay" onclick="cerrarModalImagen(event)">
        <div class="modal-contenido">
            <button class="modal-cerrar" onclick="cerrarModalImagen()">&times;</button>
            <img id="modalImg" src="" alt="Vista previa del proyecto">
            <p id="modalCaption" class="modal-caption"></p>
        </div>
    </div>

    <script>
        // ==========================================
        // SECCIÓN: FILTRADO DINÁMICO DE CATEGORÍAS
        // ==========================================
        const filterButtons = document.querySelectorAll('.filter-btn');
        const sections = document.querySelectorAll('.category-section');

        filterButtons.forEach(button => {
            button.addEventListener('click', () => {
                filterButtons.forEach(btn => btn.classList.remove('active'));
                button.classList.add('active');

                const selectedCategory = button.getAttribute('data-filter');

                sections.forEach(section => {
                    const sectionCategory = section.getAttribute('data-category');
                    section.style.display = (selectedCategory === 'all' || selectedCategory === sectionCategory)
                        ? 'block'
                        : 'none';
                });
            });
        });

        // ==========================================
        // SECCIÓN: MODAL PARA VER IMAGEN (videojuegoSpatial)
        // ==========================================
        function abrirModalImagen(rutaImagen = 'videojuegoSpatial.png', titulo = 'Experiencia Interactiva en Spatial') {
            const modal = document.getElementById('imagenModal');
            const modalImg = document.getElementById('modalImg');
            const modalCaption = document.getElementById('modalCaption');

            modalImg.src = rutaImagen;
            modalImg.alt = titulo;
            modalCaption.textContent = titulo;
            modal.classList.add('activo');
        }

        function cerrarModalImagen(event) {
            const modal = document.getElementById('imagenModal');
            if (!event || event.target === modal) {
                modal.classList.remove('activo');
            }
        }

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') cerrarModalImagen();
        });
    </script>
</body>
