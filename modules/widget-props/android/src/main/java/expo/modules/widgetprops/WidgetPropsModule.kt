package expo.modules.widgetprops

import android.content.Context
import expo.modules.kotlin.modules.Module
import expo.modules.kotlin.modules.ModuleDefinition

/**
 * Reads a widget's current props on Android. expo-widgets keeps them in its own shared preferences
 * after a button press in the widget, but has no JS getter on Android (iOS has getTimeline()).
 * The app needs them to pick up ratings made on the widget while the app was closed.
 */
class WidgetPropsModule : Module() {
  override fun definition() = ModuleDefinition {
    Name("WidgetProps")

    Function("getProps") { name: String ->
      val context = appContext.reactContext?.applicationContext ?: return@Function null
      context
        .getSharedPreferences("expo.modules.widgets", Context.MODE_PRIVATE)
        .getString("__expo_widgets_${name}_props", null)
    }

    // When the widget last redrew on its own and why ("new day", "update", "clock changed"), as JSON, or null.
    // Written by the widget's provider class (plugins/with-widget-refresh.js).
    Function("getLastRedraw") {
      val context = appContext.reactContext?.applicationContext ?: return@Function null
      val prefs = context.getSharedPreferences("cbt.widget", Context.MODE_PRIVATE)
      val at = prefs.getLong("lastRedrawAt", 0L)
      if (at == 0L) return@Function null
      org.json.JSONObject().put("at", at).put("reason", prefs.getString("lastRedrawReason", "") ?: "").toString()
    }
  }
}
