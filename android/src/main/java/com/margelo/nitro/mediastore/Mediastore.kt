package com.margelo.nitro.mediastore
  
import com.facebook.proguard.annotations.DoNotStrip

@DoNotStrip
class Mediastore : HybridMediastoreSpec() {
  override fun multiply(a: Double, b: Double): Double {
    return a * b
  }
}
