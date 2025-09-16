import  * as React from "react";
import {
  View,
  KeyboardAvoidingView,
  Modal,
  TouchableOpacity,
  StyleSheet,
  ViewStyle,
  Dimensions,
  SafeAreaView,
  Platform,
  ScrollView,
} from "react-native";
import { Icon } from "react-native-elements";

interface myProps {
  customImgSty?: any;
  modalVisible?: boolean;
  closeOnPressBack?: any;
  keyboardAvoidingViewEnabled?: boolean;
  children?: any;
  closeOnDragDown?: boolean;
  animationType?: "none" | "slide" | "fade";
  customStyles?: ViewStyle;
  dragFromTopOnly?: boolean;
  closeOnPressMask?: boolean;
  panStyle?: ViewStyle;
  dash?: boolean;
  wrapperContainer?: ViewStyle;
  draggableContainer?: ViewStyle;
  onClose?: (status: boolean) => void;
  scrollEnabled?: boolean;
  isBackdropIconClosed?: boolean;
  sheetFooter?: React.ReactNode;
}

export default function CustomBottomSheet({
  children,
  modalVisible = false,
  onClose = () => { },
  wrapperContainer = {},
  draggableContainer = {},
  keyboardAvoidingViewEnabled = true,
  animationType = "slide",
  closeOnPressMask = true,
  closeOnDragDown = true,
  dash = true,
  scrollEnabled = true,
  isBackdropIconClosed = false,
  sheetFooter,
}: myProps) {
  const [visible, setVisible] = React.useState(false);

  React.useEffect(() => {
    setVisible(modalVisible);
  }, [modalVisible]);

  const closeSheet = () => {
    setVisible(false);
    onClose(false);
  };

  return (
    <Modal
      transparent
      animationType={animationType}
      visible={visible}
      onRequestClose={() => {
        if (closeOnPressMask) closeSheet();
      }}
    >
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        enabled={keyboardAvoidingViewEnabled}
        style={[styles.wrapper, wrapperContainer]}
      >
        {/* Background mask */}
        <TouchableOpacity
          style={styles.mask}
          activeOpacity={1}
          disabled={isBackdropIconClosed}
          onPress={() => {
            if (closeOnPressMask) closeSheet();
          }}
        />

        {/* Bottom Sheet */}
        <View style={styles.sheetContentWrapper}>
          {isBackdropIconClosed && (
            <View style={styles.closeButtonWrapperContainer}>
              <TouchableOpacity
                activeOpacity={0.8}
                onPress={() => { closeSheet?.(); }}
                style={styles.closeButtonMainContainer}
              >
                <Icon name={"close-circle-outline"} type={"ionicon"} size={40} color={"#fff"} />
              </TouchableOpacity>
            </View>
          )}
          <View style={styles.bottomSheetContainer}>
            <View
              style={[
                styles.draggableContainer,
                draggableContainer,
                {
                  maxHeight: Dimensions.get("window").height * 0.8,
                },
              ]}
            >
              {/* Drag Handle */}
              {dash && (
                <View style={styles.dragHandleContainer}>
                  <TouchableOpacity
                    onPress={() => {
                      if (closeOnDragDown) closeSheet();
                    }}
                  >
                    <View style={styles.dragHandle} />
                  </TouchableOpacity>
                </View>
              )}

              {/* Scrollable content */}
              <View style={{ paddingBottom: Platform.OS === 'ios' ? 20 : 0, flexGrow: 1 }}>
                <ScrollView
                  style={styles.scrollContainer}
                  contentContainerStyle={{ paddingBottom: Platform.OS === 'ios' ? 20 : 0 }}
                  showsVerticalScrollIndicator={false}
                  scrollEnabled={scrollEnabled}
                  nestedScrollEnabled={true}
                >
                  {children}
                </ScrollView>
                <View>
                  {sheetFooter}
                </View>
              </View>
            </View>
          </View>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.7)",
    justifyContent: "flex-end",
  },
  mask: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "transparent",
  },
  bottomSheetContainer: {
    width: "100%",
    backgroundColor: "#fff",
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    overflow: "hidden",
  },
  draggableContainer: {
    backgroundColor: "#fff",
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
  },
  dragHandleContainer: {
    alignItems: "center",
    paddingVertical: 10,
  },
  dragHandle: {
    width: 48,
    height: 5,
    borderRadius: 5,
    backgroundColor: "#ccc",
  },
  scrollContainer: {
    paddingHorizontal: 16,
  },
  sheetContentWrapper: {
    // flex: 1,
  },
  closeButtonMainContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    // padding: 20,
  },
  closeButtonWrapperContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  }
});
