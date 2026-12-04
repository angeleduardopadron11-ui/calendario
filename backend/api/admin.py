from django.contrib import admin
from .models import Propiedad, FuenteICal, EventoOcupacion, TareaLimpieza

admin.site.register(Propiedad)
admin.site.register(FuenteICal)
admin.site.register(EventoOcupacion)
admin.site.register(TareaLimpieza)
# Register your models here.
