from django.urls import path
from . import views

urlpatterns = [
    path('inmuebles/', views.listar_propiedades, name='listar_inmuebles'),
    path('inmuebles/crear/', views.crear_propiedad, name='crear_inmueble'),
    path('inmuebles/eliminar/<int:id>/', views.eliminar_propiedad, name='eliminar_inmueble'),
    path('jefe/', views.api_panel_jefe, name='api_panel_jefe'),
    path('jefe/tarea/<int:tarea_id>/', views.api_actualizar_tarea, name='api_actualizar_tarea'),
]