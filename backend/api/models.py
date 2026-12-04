from django.db import models

class Propiedad(models.Model):
    TIPO_PROPIEDAD = [
        ('PROPIA', 'Propia'),
        ('TERCEROS', 'De Terceros'),
    ]
    nombre = models.CharField(max_length=100)
    tipo = models.CharField(max_length=10, choices=TIPO_PROPIEDAD, default='PROPIA')
    descripcion = models.TextField(blank=True, null=True)
    imagen = models.ImageField(upload_to='inmuebles/', blank=True, null=True)
    
    def __str__(self):
        return self.nombre

class FuenteICal(models.Model):
    propiedad = models.ForeignKey(Propiedad, on_delete=models.CASCADE, related_name='fuentes')
    url = models.URLField(max_length=500)
    ultima_sincronizacion = models.DateTimeField(null=True, blank=True)
    
    def __str__(self):
        return f"iCal de {self.propiedad.nombre}"

class EventoOcupacion(models.Model):
    fuente = models.ForeignKey(FuenteICal, on_delete=models.CASCADE, related_name='eventos')
    uid = models.CharField(max_length=255) 
    resumen = models.CharField(max_length=255, blank=True, null=True)
    fecha_inicio = models.DateTimeField()
    fecha_fin = models.DateTimeField()
    
    def __str__(self):
        return f"{self.resumen} - {self.fecha_inicio.date()}"

# AQUÍ EMPIEZA LA NUEVA CLASE
class TareaLimpieza(models.Model):
    ESTADOS = [
        ('PENDIENTE', 'Pendiente'),
        ('COMPLETADA', 'Completada'),
    ]
    propiedad = models.CharField(max_length=100)
    fecha = models.DateField()
    operario = models.CharField(max_length=100)
    estado = models.CharField(max_length=15, choices=ESTADOS, default='PENDIENTE')

    def __str__(self):
        return f"{self.propiedad} - {self.operario} ({self.estado})"